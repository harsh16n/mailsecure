from sqlalchemy import Column, Integer, String, DateTime, Text, Float, JSON
from datetime import datetime
from app.database import Base

class Analysis(Base):
    __tablename__ = "analyses"
    
    id = Column(Integer, primary_key=True, index=True)
    email_subject = Column(String(500))
    sender_email = Column(String(255))
    recipient_email = Column(String(255))
    overall_score = Column(Float)
    threat_level = Column(String(50))
    
    spf_status = Column(String(50))
    spf_sender_ip = Column(String(50))
    spf_mail_provider = Column(String(255))
    
    dkim_status = Column(String(50))
    dkim_signatures = Column(JSON)
    
    dmarc_status = Column(String(50))
    dmarc_policy = Column(String(50))
    dmarc_disposition = Column(String(50))
    
    phishing_score = Column(Float)
    suspicious_patterns = Column(Text)
    recommendations = Column(Text)
    raw_email_hash = Column(String(64), index=True)
    created_at = Column(DateTime, default=datetime.utcnow)