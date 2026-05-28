from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import hashlib
import extract_msg

from app.database import engine, get_db, Base
from app.models import Analysis
from app.schemas import EmailInput, AnalysisResult, AnalysisHistory
from app.analyzers.email_parser import EmailParser
from app.analyzers.spf_validator import SPFValidator
from app.analyzers.dkim_validator import DKIMValidator
from app.analyzers.dmarc_validator import DMARCValidator
from app.analyzers.phishing_detector import PhishingDetector
from app.analyzers.content_analyzer import ContentAnalyzer
from app.analyzers.link_scanner import LinkScanner
from app.utils.scoring import calculate_overall_score, get_threat_level, generate_recommendations

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="MailSecure API",
    description="Production Email Security Analysis Platform with Link Scanning",
    version="2.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "MailSecure Email Security Analyzer API v2.1",
        "version": "2.1.0",
        "features": [
            "File Upload (.eml, .msg)",
            "SPF/DKIM/DMARC Analysis",
            "Advanced Link Scanning",
            "Privacy Compliant",
            "Production Ready"
        ],
        "endpoints": {
            "analyze": "/api/analyze",
            "upload": "/api/upload",
            "history": "/api/history",
            "stats": "/api/stats"
        }
    }

@app.post("/api/upload", response_model=AnalysisResult)
async def upload_email_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        content = await file.read()
        
        if file.filename.endswith('.msg'):
            msg = extract_msg.Message(content)
            raw_email = msg.header.as_string() + "\n\n" + str(msg.body)
        elif file.filename.endswith('.eml'):
            raw_email = content.decode('utf-8', errors='ignore')
        else:
            raise HTTPException(status_code=400, detail="Only .eml and .msg files are supported")
        
        return analyze_email_content(raw_email, db)
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing file: {str(e)}")

@app.post("/api/analyze", response_model=AnalysisResult)
def analyze_email(email_input: EmailInput, db: Session = Depends(get_db)):
    return analyze_email_content(email_input.raw_email, db)

def analyze_email_content(raw_email: str, db: Session):
    try:
        parser = EmailParser(raw_email)
        parsed = parser.parse()
        
        auth_results = parsed.get('authentication_results', '')
        
        spf_validator = SPFValidator()
        spf_result = spf_validator.validate(parsed['from'], parsed['headers'], auth_results)
        
        dkim_validator = DKIMValidator()
        dkim_result = dkim_validator.validate(auth_results, parsed.get('dkim_signatures', []))
        
        dmarc_validator = DMARCValidator()
        dmarc_result = dmarc_validator.validate(auth_results, parsed['from'])
        
        phishing_detector = PhishingDetector()
        phishing_result = phishing_detector.analyze(
            parsed['subject'],
            parsed['body'],
            parsed['urls']
        )
        
        content_analyzer = ContentAnalyzer()
        content_result = content_analyzer.analyze(parsed['body'])
        
        link_scanner = LinkScanner()
        link_scan_results = link_scanner.scan_links(parsed['urls'])
        
        total_links = len(link_scan_results)
        safe_links = sum(1 for link in link_scan_results if link.risk_level == "safe")
        suspicious_links = sum(1 for link in link_scan_results if link.risk_level == "medium")
        malicious_links = sum(1 for link in link_scan_results if link.risk_level == "high")
        
        overall_score = calculate_overall_score(
            spf_result.score,
            dkim_result.score,
            phishing_result.score,
            content_result.score
        )
        
        if malicious_links > 0:
            overall_score = max(0, overall_score - (malicious_links * 15))
        elif suspicious_links > 0:
            overall_score = max(0, overall_score - (suspicious_links * 5))
        
        threat_level = get_threat_level(overall_score)
        
        recommendations = generate_recommendations(
            spf_result.status,
            dkim_result.status,
            phishing_result.flags,
            content_result.patterns_found
        )
        
        if malicious_links > 0:
            recommendations.insert(0, f"🔴 CRITICAL: {malicious_links} malicious link(s) detected. Do NOT click any links!")
        elif suspicious_links > 0:
            recommendations.insert(0, f"⚠️ WARNING: {suspicious_links} suspicious link(s) found. Verify before clicking.")
        
        email_hash = hashlib.sha256(raw_email.encode()).hexdigest()
        
        dkim_sigs_json = [{"domain": s.domain, "selector": s.selector, "status": s.status} for s in dkim_result.signatures]
        
        analysis_record = Analysis(
            email_subject=parsed['subject'],
            sender_email=parsed['from'],
            recipient_email=parsed['to'],
            overall_score=overall_score,
            threat_level=threat_level,
            spf_status=spf_result.status,
            spf_sender_ip=spf_result.sender_ip,
            spf_mail_provider=spf_result.mail_provider,
            dkim_status=dkim_result.status,
            dkim_signatures=dkim_sigs_json,
            dmarc_status=dmarc_result.status,
            dmarc_policy=dmarc_result.dmarc_details.policy if dmarc_result.dmarc_details else None,
            dmarc_disposition=dmarc_result.dmarc_details.disposition if dmarc_result.dmarc_details else None,
            phishing_score=phishing_result.score,
            suspicious_patterns=", ".join(phishing_result.flags),
            recommendations=", ".join(recommendations),
            raw_email_hash=email_hash
        )
        
        db.add(analysis_record)
        db.commit()
        
        return AnalysisResult(
            overall_score=overall_score,
            threat_level=threat_level,
            spf_result=spf_result,
            dkim_result=dkim_result,
            dmarc_result=dmarc_result,
            phishing_result=phishing_result,
            content_result=content_result,
            link_scan_results=link_scan_results,
            total_links=total_links,
            safe_links=safe_links,
            suspicious_links=suspicious_links,
            malicious_links=malicious_links,
            recommendations=recommendations,
            email_info={
                'subject': parsed['subject'],
                'from': parsed['from'],
                'to': parsed['to'],
                'urls_found': len(parsed['urls'])
            }
        )
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error analyzing email: {str(e)}")

@app.get("/api/history", response_model=List[AnalysisHistory])
def get_history(limit: int = 20, db: Session = Depends(get_db)):
    analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).limit(limit).all()
    return analyses

@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    total = db.query(Analysis).count()
    critical = db.query(Analysis).filter(Analysis.threat_level == "CRITICAL").count()
    high = db.query(Analysis).filter(Analysis.threat_level == "HIGH").count()
    medium = db.query(Analysis).filter(Analysis.threat_level == "MEDIUM").count()
    low = db.query(Analysis).filter(Analysis.threat_level == "LOW").count()
    
    return {
        "total_analyzed": total,
        "threat_distribution": {
            "critical": critical,
            "high": high,
            "medium": medium,
            "low": low
        }
    }