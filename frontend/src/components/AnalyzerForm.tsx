import React, { useState } from 'react';
import { SampleEmails } from './SampleEmails';

interface AnalyzerFormProps {
  onAnalyze: (email: string) => void;
  analyzing: boolean;
}

export const AnalyzerForm: React.FC<AnalyzerFormProps> = ({ onAnalyze, analyzing }) => {
  const [emailText, setEmailText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailText.trim()) {
      onAnalyze(emailText);
    }
  };

  const handleSampleSelect = (sample: string) => {
    setEmailText(sample);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🔐 MailSecure
        </h1>
        <p className="text-gray-600 text-lg">
          Email Security Analysis Platform
        </p>
      </div>

      <SampleEmails onSelectSample={handleSampleSelect} />

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Paste Email Headers or Full Email:
          </label>
          <textarea
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            className="w-full h-64 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-mono text-sm"
            placeholder="From: sender@example.com&#10;To: recipient@example.com&#10;Subject: Email subject&#10;&#10;Email body..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={analyzing || !emailText.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {analyzing ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Analyzing Security...
            </span>
          ) : (
            '🔍 Analyze Email Security'
          )}
        </button>
      </form>
    </div>
  );
};