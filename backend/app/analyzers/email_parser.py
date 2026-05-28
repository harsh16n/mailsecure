import email
import re
from email.header import decode_header
from typing import Dict, List

class EmailParser:
    def __init__(self, raw_email: str):
        self.raw_email = raw_email
        self.message = email.message_from_string(raw_email)
    
    def parse(self) -> Dict:
        return {
            'subject': self._get_subject(),
            'from': self._get_from(),
            'to': self._get_to(),
            'body': self._get_body(),
            'headers': self._get_headers(),
            'urls': self._extract_urls(),
            'authentication_results': self._get_authentication_results(),
            'dkim_signatures': self._get_dkim_signatures()
        }
    
    def _get_subject(self) -> str:
        subject = self.message.get('Subject', '')
        if subject:
            decoded = decode_header(subject)
            subject = decoded[0][0]
            if isinstance(subject, bytes):
                subject = subject.decode()
        return subject or 'No Subject'
    
    def _get_from(self) -> str:
        from_header = self.message.get('From', '')
        match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', from_header)
        return match.group(0) if match else 'unknown@unknown.com'
    
    def _get_to(self) -> str:
        to_header = self.message.get('To', '')
        match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', to_header)
        return match.group(0) if match else 'unknown@unknown.com'
    
    def _get_body(self) -> str:
        body = ""
        if self.message.is_multipart():
            for part in self.message.walk():
                if part.get_content_type() == "text/plain":
                    try:
                        body = part.get_payload(decode=True).decode()
                        break
                    except:
                        pass
        else:
            try:
                body = self.message.get_payload(decode=True).decode()
            except:
                body = str(self.message.get_payload())
        return body
    
    def _get_headers(self) -> Dict:
        return {
            'received_spf': self.message.get('Received-SPF', ''),
            'dkim_signature': self.message.get('DKIM-Signature', ''),
            'authentication_results': self.message.get('Authentication-Results', ''),
            'return_path': self.message.get('Return-Path', ''),
            'received': self.message.get('Received', '')
        }
    
    def _get_authentication_results(self) -> str:
        return self.message.get('Authentication-Results', '')
    
    def _get_dkim_signatures(self) -> List[str]:
        signatures = []
        for header, value in self.message.items():
            if header.lower() == 'dkim-signature':
                signatures.append(value)
        return signatures
    
    def _extract_urls(self) -> List[str]:
        body = self._get_body()
        url_pattern = r'https?://[^\s<>"{}|\\^`\[\]]+'
        urls = re.findall(url_pattern, body)
        return urls