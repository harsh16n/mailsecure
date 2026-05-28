// App.tsx
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FileUpload } from './components/FileUpload';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ConsentBanner } from './components/ConsentBanner';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { uploadEmailFile, type AnalysisResult } from './services/api';
import './index.css';

function HomePage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'gmail' | 'outlook'>('gmail');

  const handleFileUpload = async (file: File) => {
    setAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const analysisResults = await uploadEmailFile(file);
      setResults(analysisResults);
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
          'Failed to analyze email file. Please try again.'
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const features = [
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: 'Authentication Check',
      desc: 'SPF, DKIM & DMARC validation',
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.06a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.34 8.374" />
        </svg>
      ),
      title: 'Link Scanning',
      desc: 'URL reputation & redirect analysis',
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      ),
      title: 'Threat Detection',
      desc: 'Phishing & spoofing identification',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 tracking-tight">MailSecure</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Email Security Analysis
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Upload an email file to analyze authentication headers, scan embedded links, and detect potential threats.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm"
            >
              <span className="text-indigo-600">{f.icon}</span>
              <span className="font-medium">{f.title}</span>
              <span className="text-slate-400">—</span>
              <span className="text-slate-500">{f.desc}</span>
            </div>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Upload section — wider */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="border-b border-slate-100 px-6 py-4">
                <h3 className="text-base font-semibold text-slate-900">Upload Email File</h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  Export the email from your mail client and upload the file below.
                </p>
              </div>
              <div className="p-6">
                <FileUpload onFileSelect={handleFileUpload} uploading={analyzing} />
              </div>
            </div>
          </div>

          {/* Instructions section — narrower */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden h-full">
              <div className="border-b border-slate-100 px-6 py-4">
                <h3 className="text-base font-semibold text-slate-900">Export Instructions</h3>
                <p className="text-sm text-slate-500 mt-0.5">Choose your email client below.</p>
              </div>

              {/* Tab buttons */}
              <div className="px-6 pt-4">
                <div className="flex rounded-lg bg-slate-100 p-1">
                  <button
                    onClick={() => setActiveTab('gmail')}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all ${
                      activeTab === 'gmail'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth={1.5}/>
                    </svg>
                    Gmail
                    <span className="text-[10px] font-medium bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">.eml</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('outlook')}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all ${
                      activeTab === 'outlook'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth={1.5}/>
                      <path d="M3 9h18" stroke="currentColor" strokeWidth={1.5}/>
                      <path d="M9 5v14" stroke="currentColor" strokeWidth={1.5}/>
                    </svg>
                    Outlook
                    <span className="text-[10px] font-medium bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">.eml/.msg</span>
                  </button>
                </div>
              </div>

             {/* Tab content */}
<div className="px-6 py-5">
  {activeTab === 'gmail' ? (
    <ol className="space-y-3">
      {[
        'Open Gmail in your browser and select the email.',
        <>Click the <strong>three-dot menu</strong> (⋮) at the top-right of the message.</>,
        <>Select <strong>Download message</strong>.</>,
        <>Upload the downloaded <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.eml</code> file above.</>,
      ].map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">
            {i + 1}
          </span>
          <span className="text-sm text-slate-600 leading-6">{step}</span>
        </li>
      ))}
    </ol>
  ) : (
    <ol className="space-y-3">
      {[
        'Open Outlook (browser or desktop app) and select the email.',
        <>Click the <strong>three-dot menu</strong> (···) or go to <strong>File → Save As</strong>.</>,
        <>
          Save/download the email as{' '}
          <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.eml</code>{' '}
          (Outlook Web) or{' '}
          <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.msg</code>{' '}
          (Outlook Desktop).
        </>,
        'Save the file to your device.',
        <>
          Upload the saved{' '}
          <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">
            .eml / .msg
          </code>{' '}
          file above.
        </>,
      ].map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">
            {i + 1}
          </span>
          <span className="text-sm text-slate-600 leading-6">{step}</span>
        </li>
      ))}
    </ol>
  )}

  <div className="mt-5 rounded-lg bg-amber-50 border border-amber-200 px-4 py-3">
    <div className="flex gap-2">
      <svg
        className="h-4 w-4 text-amber-600 mt-0.5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
        />
      </svg>

      <p className="text-xs text-amber-800 leading-5">
        {activeTab === 'gmail'
          ? 'The "Download message" option is only available in the Gmail web interface, not in the mobile app.'
          : 'Outlook Web downloads .eml files, while Outlook Desktop saves .msg files. Drag-and-drop from Outlook Desktop also creates a valid .msg file.'}
      </p>
    </div>
  </div>
</div>
            </div>
          </div>
        </div>

        {/* Error alert */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4">
            <div className="flex gap-3">
              <svg className="h-5 w-5 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-red-800">Analysis Failed</p>
                <p className="text-sm text-red-700 mt-0.5">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {results && (
          <div className="mt-8">
            <ResultsDashboard results={results} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-slate-900">MailSecure</span>
              <span className="text-xs text-slate-400">v2.1</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="/privacy"
                className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
              >
                Terms & Conditions
              </a>
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} MailSecure. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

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