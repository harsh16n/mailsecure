import re
from typing import List
from app.schemas import PhishingResult

class PhishingDetector:
    URGENT_KEYWORDS = [
        'urgent', 'immediate action', 'act now', 'verify now', 'confirm immediately',
        'suspended', 'locked', 'unusual activity', 'verify your account',
        'update payment', 'expire', 'limited time'
    ]
    
    FINANCIAL_KEYWORDS = [
        'wire transfer', 'send money', 'payment required', 'invoice attached',
        'bank account', 'credit card', 'ssn', 'social security', 'tax refund'
    ]
    
    SUSPICIOUS_DOMAINS = [
        'bit.ly', 'tinyurl.com', 'goo.gl', 't.co'
    ]
    
    def analyze(self, subject: str, body: str, urls: List[str]) -> PhishingResult:
        score = 100
        flags = []
        suspicious_urls = []
        
        text = f"{subject} {body}".lower()
        
        for keyword in self.URGENT_KEYWORDS:
            if keyword in text:
                score -= 10
                flags.append(f"Urgent language detected: '{keyword}'")
        
        for keyword in self.FINANCIAL_KEYWORDS:
            if keyword in text:
                score -= 15
                flags.append(f"Financial keyword detected: '{keyword}'")
        
        if len(urls) > 3:
            score -= 10
            flags.append(f"Multiple URLs found ({len(urls)} links)")
        
        for url in urls:
            for suspicious_domain in self.SUSPICIOUS_DOMAINS:
                if suspicious_domain in url:
                    score -= 20
                    flags.append(f"Shortened URL detected: {url}")
                    suspicious_urls.append(url)
                    break
            
            if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
                score -= 25
                flags.append(f"IP address in URL: {url}")
                suspicious_urls.append(url)
        
        if re.search(r'click\s+here|click\s+this|download\s+attachment', text, re.IGNORECASE):
            score -= 10
            flags.append("Suspicious call-to-action detected")
        
        email_pattern = r'[\w\.-]+@[\w\.-]+\.\w+'
        emails_in_body = re.findall(email_pattern, body)
        if len(emails_in_body) > 2:
            score -= 5
            flags.append("Multiple email addresses in body")
        
        score = max(0, score)
        
        return PhishingResult(
            score=score,
            flags=flags,
            suspicious_urls=suspicious_urls
        )