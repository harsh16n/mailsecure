import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const ConsentBanner: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('mailsecure_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('mailsecure_consent', 'true');
    localStorage.setItem('mailsecure_consent_date', new Date().toISOString());
    setShowBanner(false);
  };

  const handleDecline = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-6 shadow-2xl z-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-2">🍪 Privacy & Data Usage</h3>
            <p className="text-sm text-gray-300">
              We analyze email files you upload to provide security insights. We do NOT store email content permanently. 
              By continuing, you agree to our{' '}
              <Link to="/privacy" className="text-blue-400 hover:underline">Privacy Policy</Link>
              {' '}and{' '}
              <Link to="/terms" className="text-blue-400 hover:underline">Terms & Conditions</Link>.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDecline}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg font-semibold transition"
            >
              Accept & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};