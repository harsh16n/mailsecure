import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FileUpload } from './components/FileUpload';
import { AnalyzerForm } from './components/AnalyzerForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ConsentBanner } from './components/ConsentBanner';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { analyzeEmail, uploadEmailFile, type AnalysisResult } from './services/api';
import './index.css';

function HomePage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'upload' | 'paste'>('upload');

  const handleFileUpload = async (file: File) => {
    setAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const analysisResults = await uploadEmailFile(file);
      setResults(analysisResults);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to analyze email file. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAnalyze = async (emailText: string) => {
    setAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const analysisResults = await analyzeEmail(emailText);
      setResults(analysisResults);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to analyze email. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3">
            🔐 MailSecure
          </h1>
          <p className="text-white text-xl opacity-90 mb-2">
            Professional Email Security Analysis Platform
          </p>
          <p className="text-white text-sm opacity-75">
            Advanced SPF/DKIM/DMARC Validation • Link Security Scanning • Threat Detection
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="flex justify-center mb-6 space-x-4">
            <button
              onClick={() => setMode('upload')}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                mode === 'upload'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📁 Upload File (.eml, .msg)
            </button>
            <button
              onClick={() => setMode('paste')}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                mode === 'paste'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📋 Paste Email
            </button>
          </div>

          {mode === 'upload' ? (
            <FileUpload onFileSelect={handleFileUpload} uploading={analyzing} />
          ) : (
            <AnalyzerForm onAnalyze={handleAnalyze} analyzing={analyzing} />
          )}
        </div>

        {error && (
          <div className="bg-red-100 border-2 border-red-300 text-red-800 px-6 py-4 rounded-xl mb-6">
            <p className="font-semibold">⚠️ Error:</p>
            <p>{error}</p>
          </div>
        )}

        {results && <ResultsDashboard results={results} />}

        <footer className="mt-12 text-center text-white">
          <div className="flex justify-center space-x-6 mb-4">
            <a href="/privacy" className="hover:underline opacity-75 hover:opacity-100 transition">
              Privacy Policy
            </a>
            <span className="opacity-50">•</span>
            <a href="/terms" className="hover:underline opacity-75 hover:opacity-100 transition">
              Terms & Conditions
            </a>
          </div>
          <p className="text-sm opacity-75">
            Production-Ready Email Security Analysis | MailSecure v2.1
          </p>
          <p className="text-xs opacity-50 mt-2">
            © {new Date().getFullYear()} MailSecure. All rights reserved.
          </p>
        </footer>
      </div>
      
      <ConsentBanner />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />
      </Routes>
    </Router>
  );
}

export default App;