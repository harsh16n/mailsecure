import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface LinkScanResult {
  url: string;
  status: string;
  risk_level: string;
  details: string;
  is_shortened: boolean;
  final_url?: string;
}

export interface DKIMSignature {
  domain: string;
  selector: string;
  status: string;
}

export interface DMARCDetails {
  status: string;
  policy: string;
  subdomain_policy: string;
  disposition: string;
  alignment_domain: string;
}

export interface AnalysisResult {
  overall_score: number;
  threat_level: string;
  spf_result: {
    status: string;
    score: number;
    details: string;
    sender_ip?: string;
    mail_provider?: string;
  };
  dkim_result: {
    status: string;
    score: number;
    details: string;
    signatures: DKIMSignature[];
  };
  dmarc_result: {
    status: string;
    score: number;
    details: string;
    dmarc_details?: DMARCDetails;
  };
  phishing_result: {
    score: number;
    flags: string[];
    suspicious_urls: string[];
  };
  content_result: {
    has_sensitive_data: boolean;
    patterns_found: string[];
    score: number;
  };
  link_scan_results: LinkScanResult[];
  total_links: number;
  safe_links: number;
  suspicious_links: number;
  malicious_links: number;
  recommendations: string[];
  email_info: {
    subject: string;
    from: string;
    to: string;
    urls_found: number;
  };
}

export const analyzeEmail = async (rawEmail: string): Promise<AnalysisResult> => {
  const response = await api.post('/api/analyze', { raw_email: rawEmail });
  return response.data;
};

export const uploadEmailFile = async (file: File): Promise<AnalysisResult> => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/api/history');
  return response.data;
};

export const getStats = async () => {
  const response = await api.get('/api/stats');
  return response.data;
};