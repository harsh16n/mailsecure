from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class EmailInput(BaseModel):
    raw_email: str

class LinkScanResult(BaseModel):
    url: str
    status: str
    risk_level: str
    details: str
    is_shortened: bool
    final_url: Optional[str] = None

class DKIMSignature(BaseModel):
    domain: str
    selector: str
    status: str

class DMARCDetails(BaseModel):
    status: str
    policy: str
    subdomain_policy: str
    disposition: str
    alignment_domain: str

class SPFResult(BaseModel):
    status: str
    score: int
    details: str
    sender_ip: Optional[str] = None
    mail_provider: Optional[str] = None

class DKIMResult(BaseModel):
    status: str
    score: int
    details: str
    signatures: List[DKIMSignature] = []

class DMARCResult(BaseModel):
    status: str
    score: int
    details: str
    dmarc_details: Optional[DMARCDetails] = None

class PhishingResult(BaseModel):
    score: int
    flags: List[str]
    suspicious_urls: List[str]

class ContentResult(BaseModel):
    has_sensitive_data: bool
    patterns_found: List[str]
    score: int

class AnalysisResult(BaseModel):
    overall_score: float
    threat_level: str
    spf_result: SPFResult
    dkim_result: DKIMResult
    dmarc_result: DMARCResult
    phishing_result: PhishingResult
    content_result: ContentResult
    link_scan_results: List[LinkScanResult] = []
    total_links: int = 0
    safe_links: int = 0
    suspicious_links: int = 0
    malicious_links: int = 0
    recommendations: List[str]
    email_info: dict

class AnalysisHistory(BaseModel):
    id: int
    email_subject: str
    sender_email: str
    overall_score: float
    threat_level: str
    created_at: datetime
    
    class Config:
        from_attributes = True