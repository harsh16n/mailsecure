import re
from typing import List
from app.schemas import DKIMResult, DKIMSignature

class DKIMValidator:
    def validate(self, auth_results: str, dkim_signature_headers: List[str]) -> DKIMResult:
        signatures = []
        
        for sig_header in dkim_signature_headers:
            domain_match = re.search(r'd=([^;\s]+)', sig_header)
            selector_match = re.search(r's=([^;\s]+)', sig_header)
            
            if domain_match:
                domain = domain_match.group(1)
                selector = selector_match.group(1) if selector_match else "unknown"
                
                if f'dkim=pass' in auth_results.lower() and domain in auth_results.lower():
                    status = "pass"
                else:
                    status = "present"
                
                signatures.append(DKIMSignature(
                    domain=domain,
                    selector=selector,
                    status=status
                ))
        
        if signatures:
            passed_count = sum(1 for s in signatures if s.status == "pass")
            
            if passed_count > 0:
                return DKIMResult(
                    status="pass",
                    score=100,
                    details=f"DKIM validation passed ({passed_count} signature(s) verified)",
                    signatures=signatures
                )
            else:
                return DKIMResult(
                    status="present",
                    score=60,
                    details=f"DKIM signatures found but not verified ({len(signatures)} signature(s))",
                    signatures=signatures
                )
        else:
            if 'dkim=pass' in auth_results.lower():
                return DKIMResult(
                    status="pass",
                    score=80,
                    details="DKIM passed but signature details not available",
                    signatures=[]
                )
            else:
                return DKIMResult(
                    status="missing",
                    score=30,
                    details="No DKIM signature found",
                    signatures=[]
                )