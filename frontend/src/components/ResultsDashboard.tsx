import React from 'react';
import {type AnalysisResult } from '../services/api';
import { LinkScanResults } from './LinkScanResults';

interface ResultsDashboardProps {
  results: AnalysisResult;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ results }) => {
  const getThreatColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'bg-green-100 text-green-800 border-green-300';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'HIGH': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'CRITICAL': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'pass') return '✅';
    if (status === 'fail') return '❌';
    if (status === 'missing' || status === 'none') return '⚠️';
    return '🔍';
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 mt-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        📊 Comprehensive Security Analysis
      </h2>

      {/* Overall Score */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-600 mb-2">Overall Security Score</p>
            <p className={`text-5xl font-bold ${getScoreColor(results.overall_score)}`}>
              {results.overall_score}/100
            </p>
          </div>
          <div className={`px-6 py-3 rounded-xl border-2 ${getThreatColor(results.threat_level)}`}>
            <p className="text-sm font-semibold">THREAT LEVEL</p>
            <p className="text-2xl font-bold">{results.threat_level}</p>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className={`h-4 rounded-full transition-all ${
              results.overall_score >= 80 ? 'bg-green-500' :
              results.overall_score >= 60 ? 'bg-yellow-500' :
              results.overall_score >= 40 ? 'bg-orange-500' : 'bg-red-500'
            }`}
            style={{ width: `${results.overall_score}%` }}
          />
        </div>
      </div>

      {/* Authentication Results Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4">Authentication Results</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border-2 border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">Authentication</th>
                <th className="px-6 py-3 text-left font-semibold">Result</th>
                <th className="px-6 py-3 text-left font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 font-semibold">SPF</td>
                <td className="px-6 py-4">
                  <span className="text-2xl">{getStatusIcon(results.spf_result.status)}</span>
                </td>
                <td className="px-6 py-4">
                  {results.spf_result.sender_ip && (
                    <p className="text-sm"><strong>IP:</strong> {results.spf_result.sender_ip}</p>
                  )}
                  {results.spf_result.mail_provider && (
                    <p className="text-sm"><strong>Provider:</strong> {results.spf_result.mail_provider}</p>
                  )}
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-semibold">DKIM</td>
                <td className="px-6 py-4">
                  <span className="text-2xl">{getStatusIcon(results.dkim_result.status)}</span>
                </td>
                <td className="px-6 py-4">
                  {results.dkim_result.signatures.length > 0 && (
                    <p className="text-sm"><strong>{results.dkim_result.signatures.length} signature(s) found</strong></p>
                  )}
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-semibold">DMARC</td>
                <td className="px-6 py-4">
                  <span className="text-2xl">{getStatusIcon(results.dmarc_result.status)}</span>
                </td>
                <td className="px-6 py-4">
                  {results.dmarc_result.dmarc_details && (
                    <p className="text-sm"><strong>Policy:</strong> {results.dmarc_result.dmarc_details.policy}</p>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* SPF Details */}
      <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
        <h3 className="font-bold text-lg mb-3 flex items-center">
          {getStatusIcon(results.spf_result.status)} SPF (Sender Policy Framework)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          SPF verifies whether the sending mail server is allowed to send email for that domain.
        </p>
        <div className="bg-gray-50 p-4 rounded-lg mb-3">
          <p className="font-mono text-sm">
            spf={results.spf_result.status}
          </p>
        </div>
        <div className="space-y-2 text-sm">
          {results.spf_result.sender_ip && (
            <p><strong>• Sending IP:</strong> {results.spf_result.sender_ip}</p>
          )}
          {results.spf_result.mail_provider && (
            <p><strong>• Mail provider:</strong> {results.spf_result.mail_provider}</p>
          )}
          <p><strong>• Details:</strong> {results.spf_result.details}</p>
        </div>
      </div>

      {/* DKIM Details */}
      <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
        <h3 className="font-bold text-lg mb-3 flex items-center">
          {getStatusIcon(results.dkim_result.status)} DKIM (DomainKeys Identified Mail)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          DKIM confirms the message content was signed and not modified in transit.
        </p>
        
        {results.dkim_result.signatures.length > 0 && (
          <>
            <p className="font-semibold mb-2">Found {results.dkim_result.signatures.length} DKIM signature(s):</p>
            {results.dkim_result.signatures.map((sig, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-lg mb-3">
                <p className="font-semibold mb-1">{idx + 1}. Domain:</p>
                <p className="font-mono text-sm">d={sig.domain}</p>
                <p className="font-mono text-sm">selector={sig.selector}</p>
                <p className="text-sm mt-2">
                  <span className={`px-2 py-1 rounded ${sig.status === 'pass' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                    {sig.status.toUpperCase()}
                  </span>
                </p>
              </div>
            ))}
          </>
        )}
        <p className="text-sm text-gray-600">{results.dkim_result.details}</p>
      </div>

      {/* DMARC Details */}
      <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
        <h3 className="font-bold text-lg mb-3 flex items-center">
          {getStatusIcon(results.dmarc_result.status)} DMARC (Domain-based Message Authentication)
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          DMARC checks whether SPF and/or DKIM align with the visible sender domain.
        </p>
        
        {results.dmarc_result.dmarc_details && (
          <>
            <div className="bg-gray-50 p-4 rounded-lg mb-3">
              <p className="font-mono text-sm mb-1">dmarc={results.dmarc_result.status}</p>
              <p className="font-mono text-sm">p={results.dmarc_result.dmarc_details.policy}</p>
              <p className="font-mono text-sm">sp={results.dmarc_result.dmarc_details.subdomain_policy}</p>
              <p className="font-mono text-sm">dis={results.dmarc_result.dmarc_details.disposition}</p>
              <p className="font-mono text-sm">header.from={results.dmarc_result.dmarc_details.alignment_domain}</p>
            </div>
            
            <div className="mt-4 space-y-2 text-sm">
              <p><strong>• Policy:</strong> {results.dmarc_result.dmarc_details.policy}</p>
              <p className="text-gray-600 ml-4">
                → {results.dmarc_result.dmarc_details.policy === 'QUARANTINE' 
                  ? 'Failed messages should typically go to spam/quarantine.'
                  : results.dmarc_result.dmarc_details.policy === 'REJECT'
                  ? 'Failed messages should be rejected.'
                  : 'No specific action for failed messages.'}
              </p>
              <p><strong>• Actual disposition:</strong> {results.dmarc_result.dmarc_details.disposition}</p>
              <p className="text-gray-600 ml-4">
                → {results.dmarc_result.dmarc_details.disposition === 'NONE'
                  ? 'This email passed checks, so no action was applied.'
                  : 'Action was taken based on policy.'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Link Scan Results */}
      <LinkScanResults
        results={results.link_scan_results}
        totalLinks={results.total_links}
        safeLinks={results.safe_links}
        suspiciousLinks={results.suspicious_links}
        maliciousLinks={results.malicious_links}
      />

      {/* Phishing Patterns */}
      {results.phishing_result.flags.length > 0 && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-lg text-red-800 mb-3">
            🚨 Suspicious Patterns Detected ({results.phishing_result.flags.length})
          </h3>
          <ul className="space-y-2">
            {results.phishing_result.flags.map((flag, index) => (
              <li key={index} className="text-red-700 flex items-start">
                <span className="mr-2">•</span>
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sensitive Data */}
      {results.content_result.patterns_found.length > 0 && (
        <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-lg text-orange-800 mb-3">
            ⚠️ Sensitive Data Detected
          </h3>
          <ul className="space-y-2">
            {results.content_result.patterns_found.map((pattern, index) => (
              <li key={index} className="text-orange-700 flex items-start">
                <span className="mr-2">•</span>
                <span>{pattern}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
        <h3 className="font-bold text-lg text-blue-800 mb-3">
          💡 Security Recommendations
        </h3>
        <ul className="space-y-2">
          {results.recommendations.map((rec, index) => (
            <li key={index} className="text-blue-700 flex items-start">
              <span className="mr-2">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Overall Conclusion */}
      <div className={`border-2 rounded-xl p-6 ${
        results.overall_score >= 80 ? 'bg-green-50 border-green-200' :
        results.overall_score >= 60 ? 'bg-yellow-50 border-yellow-200' :
        'bg-red-50 border-red-200'
      }`}>
        <h3 className="font-bold text-lg mb-3">Overall Conclusion</h3>
        <p className="mb-2">
          This email appears{' '}
          <strong>
            {results.overall_score >= 80 ? 'properly authenticated and safe' :
             results.overall_score >= 60 ? 'moderately secure but requires caution' :
             'highly suspicious and potentially dangerous'}
          </strong>:
        </p>
        <ul className="space-y-1 mb-3">
          <li>{getStatusIcon(results.spf_result.status)} SPF {results.spf_result.status}</li>
          <li>{getStatusIcon(results.dkim_result.status)} DKIM {results.dkim_result.status}</li>
          <li>{getStatusIcon(results.dmarc_result.status)} DMARC {results.dmarc_result.status}</li>
        </ul>
        <p className="text-sm">
          {results.overall_score >= 80 
            ? 'From an email-authentication perspective, this message looks legitimate.'
            : 'Exercise extreme caution. Verify sender authenticity before taking any action.'}
        </p>
      </div>

      {/* Email Info */}
      <div className="mt-6 pt-6 border-t-2 border-gray-200">
        <h3 className="font-bold text-gray-700 mb-3">📧 Email Information</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <p><span className="font-semibold">From:</span> {results.email_info.from}</p>
          <p><span className="font-semibold">To:</span> {results.email_info.to}</p>
          <p><span className="font-semibold">Subject:</span> {results.email_info.subject}</p>
          <p><span className="font-semibold">Total URLs:</span> {results.email_info.urls_found}</p>
        </div>
      </div>
    </div>
  );
};