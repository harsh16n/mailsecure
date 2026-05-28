import React from 'react';
import { type LinkScanResult } from '../services/api';

interface LinkScanResultsProps {
  results: LinkScanResult[];
  totalLinks: number;
  safeLinks: number;
  suspiciousLinks: number;
  maliciousLinks: number;
}

export const LinkScanResults: React.FC<LinkScanResultsProps> = ({
  results,
  totalLinks,
  safeLinks,
  suspiciousLinks,
  maliciousLinks
}) => {
  if (totalLinks === 0) {
    return (
      <div className="border-2 border-gray-200 rounded-xl p-6">
        <h3 className="font-bold text-lg mb-3">🔗 Link Analysis</h3>
        <p className="text-gray-600">No links found in this email.</p>
      </div>
    );
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'safe': return 'bg-green-100 text-green-800 border-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'high': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'safe': return '✅';
      case 'medium': return '⚠️';
      case 'high': return '🔴';
      default: return '❓';
    }
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 mb-6">
      <h3 className="font-bold text-lg mb-4">🔗 Link Security Analysis</h3>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-blue-600">{totalLinks}</p>
          <p className="text-sm text-gray-600">Total Links</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-green-600">{safeLinks}</p>
          <p className="text-sm text-gray-600">Safe</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-yellow-600">{suspiciousLinks}</p>
          <p className="text-sm text-gray-600">Suspicious</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-red-600">{maliciousLinks}</p>
          <p className="text-sm text-gray-600">Malicious</p>
        </div>
      </div>

      {/* Individual Link Results */}
      <div className="space-y-3">
        <h4 className="font-semibold mb-2">Detailed Link Scan:</h4>
        {results.map((link, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg p-4 ${getRiskColor(link.risk_level)}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{getRiskIcon(link.risk_level)}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskColor(link.risk_level)}`}>
                    {link.risk_level.toUpperCase()}
                  </span>
                  {link.is_shortened && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold">
                      SHORTENED URL
                    </span>
                  )}
                </div>
                
                <p className="font-mono text-sm break-all mb-2">
                  {link.url}
                </p>
                
                {link.final_url && link.final_url !== link.url && (
                  <div className="bg-white bg-opacity-50 p-2 rounded mt-2">
                    <p className="text-xs font-semibold">Redirects to:</p>
                    <p className="font-mono text-xs break-all">{link.final_url}</p>
                  </div>
                )}
                
                <p className="text-sm mt-2">
                  <strong>Analysis:</strong> {link.details}
                </p>
                
                {link.risk_level === 'high' && (
                  <div className="mt-3 bg-red-200 bg-opacity-50 p-2 rounded">
                    <p className="text-sm font-bold">
                      ⚠️ DO NOT CLICK THIS LINK - Potential phishing or malware threat
                    </p>
                  </div>
                )}
                
                {link.risk_level === 'medium' && (
                  <div className="mt-3 bg-yellow-200 bg-opacity-50 p-2 rounded">
                    <p className="text-sm font-bold">
                      ⚠️ Exercise caution - Verify destination before clicking
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {maliciousLinks > 0 && (
        <div className="mt-4 bg-red-100 border-2 border-red-300 p-4 rounded-lg">
          <p className="font-bold text-red-800 text-lg">
            🚨 CRITICAL WARNING
          </p>
          <p className="text-red-700 mt-2">
            This email contains {maliciousLinks} malicious link(s). This is a strong indicator of a 
            phishing attempt. Do NOT click any links and delete this email immediately.
          </p>
        </div>
      )}
    </div>
  );
};