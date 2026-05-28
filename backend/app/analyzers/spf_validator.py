import re
from app.schemas import SPFResult

class SPFValidator:
    def validate(self, email_from: str, headers: dict, auth_results: str) -> SPFResult:
        domain = email_from.split('@')[1] if '@' in email_from else None
        
        if not domain:
            return SPFResult(
                status="fail",
                score=0,
                details="Invalid sender email format"
            )
        
        sender_ip = None
        mail_provider = None
        
        received_spf = headers.get('received_spf', '').lower()
        
        ip_match = re.search(r'client-ip=(\d+\.\d+\.\d+\.\d+)', received_spf)
        if ip_match:
            sender_ip = ip_match.group(1)
        
        if 'amazon' in received_spf.lower() or 'ses' in received_spf.lower():
            mail_provider = "Amazon SES"
        elif 'google' in received_spf.lower():
            mail_provider = "Google"
        elif 'microsoft' in received_spf.lower():
            mail_provider = "Microsoft"
        
        if 'spf=pass' in auth_results.lower() or 'pass' in received_spf:
            return SPFResult(
                status="pass",
                score=100,
                details=f"SPF record validated for domain {domain}",
                sender_ip=sender_ip,
                mail_provider=mail_provider
            )
        elif 'fail' in received_spf or 'spf=fail' in auth_results.lower():
            return SPFResult(
                status="fail",
                score=0,
                details=f"SPF validation failed for domain {domain}",
                sender_ip=sender_ip,
                mail_provider=mail_provider
            )
        elif 'softfail' in received_spf or 'spf=softfail' in auth_results.lower():
            return SPFResult(
                status="softfail",
                score=40,
                details=f"SPF soft fail for domain {domain}",
                sender_ip=sender_ip,
                mail_provider=mail_provider
            )
        elif 'neutral' in received_spf or 'spf=neutral' in auth_results.lower():
            return SPFResult(
                status="neutral",
                score=60,
                details=f"SPF neutral result for domain {domain}",
                sender_ip=sender_ip,
                mail_provider=mail_provider
            )
        else:
            return SPFResult(
                status="none",
                score=30,
                details=f"No SPF record found for {domain}",
                sender_ip=sender_ip,
                mail_provider=mail_provider
            )