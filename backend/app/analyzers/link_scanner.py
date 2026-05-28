import re
import requests
from typing import List
from urllib.parse import urlparse
from app.schemas import LinkScanResult

class LinkScanner:
    SHORTENED_DOMAINS = [
        'bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly',
        'is.gd', 'buff.ly', 'adf.ly', 'short.link', 'tiny.cc'
    ]
    
    SUSPICIOUS_KEYWORDS = [
        'login', 'verify', 'account', 'secure', 'update',
        'confirm', 'password', 'banking', 'paypal', 'amazon'
    ]
    
    SUSPICIOUS_TLDS = [
        '.tk', '.ml', '.ga', '.cf', '.gq', '.xyz', '.top',
        '.work', '.click', '.link', '.win', '.download'
    ]
    
    def scan_links(self, urls: List[str]) -> List[LinkScanResult]:
        results = []
        
        for url in urls:
            result = self._scan_single_link(url)
            results.append(result)
        
        return results
    
    def _scan_single_link(self, url: str) -> LinkScanResult:
        try:
            parsed = urlparse(url)
            domain = parsed.netloc.lower()
            path = parsed.path.lower()
            
            is_shortened = any(short_domain in domain for short_domain in self.SHORTENED_DOMAINS)
            
            risk_level = "safe"
            status = "clean"
            details = []
            final_url = None
            
            if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', domain):
                risk_level = "high"
                status = "suspicious"
                details.append("Uses IP address instead of domain name")
            
            if is_shortened:
                risk_level = "medium"
                status = "warning"
                details.append("Shortened URL detected - actual destination hidden")
                try:
                    response = requests.head(url, allow_redirects=True, timeout=3)
                    final_url = response.url
                    details.append(f"Redirects to: {final_url}")
                except:
                    details.append("Could not resolve shortened URL")
            
            if any(tld in domain for tld in self.SUSPICIOUS_TLDS):
                risk_level = "medium" if risk_level == "safe" else "high"
                status = "warning" if status == "clean" else "suspicious"
                details.append(f"Uses suspicious TLD: {domain.split('.')[-1]}")
            
            suspicious_keyword_found = any(keyword in path or keyword in domain.lower() 
                                          for keyword in self.SUSPICIOUS_KEYWORDS)
            if suspicious_keyword_found:
                if risk_level == "safe":
                    risk_level = "medium"
                    status = "warning"
                details.append("Contains suspicious keywords commonly used in phishing")
            
            if '@' in url:
                risk_level = "high"
                status = "suspicious"
                details.append("URL contains '@' symbol - possible phishing technique")
            
            if url.count('//') > 1:
                risk_level = "high"
                status = "suspicious"
                details.append("Multiple '//' in URL - possible obfuscation")
            
            if len(domain) > 50:
                risk_level = "medium" if risk_level == "safe" else risk_level
                status = "warning" if status == "clean" else status
                details.append("Unusually long domain name")
            
            homograph_chars = ['а', 'е', 'о', 'р', 'с', 'у', 'х']
            if any(char in domain for char in homograph_chars):
                risk_level = "high"
                status = "suspicious"
                details.append("Possible homograph attack detected (look-alike characters)")
            
            if not details:
                details.append("No security issues detected")
            
            return LinkScanResult(
                url=url,
                status=status,
                risk_level=risk_level,
                details="; ".join(details),
                is_shortened=is_shortened,
                final_url=final_url
            )
        
        except Exception as e:
            return LinkScanResult(
                url=url,
                status="error",
                risk_level="unknown",
                details=f"Error scanning URL: {str(e)}",
                is_shortened=False,
                final_url=None
            )