import re
from app.schemas import DMARCResult, DMARCDetails

class DMARCValidator:
    def validate(self, auth_results: str, email_from: str) -> DMARCResult:
        domain = email_from.split('@')[1] if '@' in email_from else "unknown"
        
        dmarc_pass = 'dmarc=pass' in auth_results.lower()
        
        policy_match = re.search(r'policy\.dmarc=(\w+)', auth_results)
        policy = policy_match.group(1) if policy_match else "none"
        
        sp_match = re.search(r'policy\.dmarc-sp=(\w+)', auth_results)
        subdomain_policy = sp_match.group(1) if sp_match else policy
        
        dis_match = re.search(r'policy\.dmarc-dis=(\w+)', auth_results)
        disposition = dis_match.group(1) if dis_match else "none"
        
        if dmarc_pass:
            dmarc_details = DMARCDetails(
                status="pass",
                policy=policy.upper(),
                subdomain_policy=subdomain_policy.upper(),
                disposition=disposition.upper(),
                alignment_domain=domain
            )
            
            return DMARCResult(
                status="pass",
                score=100,
                details=f"DMARC validation passed for {domain}",
                dmarc_details=dmarc_details
            )
        elif 'dmarc=fail' in auth_results.lower():
            return DMARCResult(
                status="fail",
                score=0,
                details=f"DMARC validation failed for {domain}",
                dmarc_details=None
            )
        else:
            return DMARCResult(
                status="none",
                score=30,
                details=f"No DMARC policy found for {domain}",
                dmarc_details=None
            )