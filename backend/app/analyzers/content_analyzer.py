import re
from typing import List
from app.schemas import ContentResult

class ContentAnalyzer:
    def analyze(self, body: str) -> ContentResult:
        patterns_found = []
        score = 100
        
        cc_pattern = r'\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b'
        if re.search(cc_pattern, body):
            patterns_found.append("Potential credit card number")
            score -= 30
        
        ssn_pattern = r'\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b'
        if re.search(ssn_pattern, body):
            patterns_found.append("Potential SSN")
            score -= 30
        
        phone_pattern = r'\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b'
        phones = re.findall(phone_pattern, body)
        if len(phones) > 2:
            patterns_found.append(f"Multiple phone numbers ({len(phones)} found)")
            score -= 10
        
        password_pattern = r'password[\s:=]+[\w!@#$%^&*]+'
        if re.search(password_pattern, body, re.IGNORECASE):
            patterns_found.append("Potential password in plaintext")
            score -= 25
        
        score = max(0, score)
        
        return ContentResult(
            has_sensitive_data=len(patterns_found) > 0,
            patterns_found=patterns_found,
            score=score
        )