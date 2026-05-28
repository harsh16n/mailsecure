from typing import List

def calculate_overall_score(spf_score: int, dkim_score: int, phishing_score: int, content_score: int) -> float:
    weights = {
        'spf': 0.25,
        'dkim': 0.20,
        'phishing': 0.35,
        'content': 0.20
    }
    
    overall = (
        spf_score * weights['spf'] +
        dkim_score * weights['dkim'] +
        phishing_score * weights['phishing'] +
        content_score * weights['content']
    )
    
    return round(overall, 2)

def get_threat_level(score: float) -> str:
    if score >= 80:
        return "LOW"
    elif score >= 60:
        return "MEDIUM"
    elif score >= 40:
        return "HIGH"
    else:
        return "CRITICAL"

def generate_recommendations(spf_status: str, dkim_status: str, phishing_flags: List[str], content_patterns: List[str]) -> List[str]:
    recommendations = []
    
    if spf_status in ['fail', 'softfail', 'none']:
        recommendations.append("⚠️ SPF validation failed. Sender may be spoofed. Verify sender authenticity.")
    
    if dkim_status in ['fail', 'missing']:
        recommendations.append("⚠️ DKIM signature missing or invalid. Email integrity cannot be verified.")
    
    if len(phishing_flags) > 3:
        recommendations.append("🔴 Multiple phishing indicators detected. Exercise extreme caution.")
    elif len(phishing_flags) > 0:
        recommendations.append("⚠️ Suspicious patterns detected. Verify sender before taking action.")
    
    if len(content_patterns) > 0:
        recommendations.append("🔴 Sensitive data detected in email. Do not forward or share.")
    
    if not recommendations:
        recommendations.append("✅ Email appears legitimate. However, always verify sender for sensitive actions.")
    
    return recommendations