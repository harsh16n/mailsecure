import React from 'react';

interface SampleEmailsProps {
  onSelectSample: (email: string) => void;
}

const SAMPLE_PHISHING = `From: security@paypa1-verify.com
To: victim@company.com
Subject: URGENT: Verify Your Account Now
Received-SPF: fail

Dear Customer,

Your PayPal account has been temporarily suspended due to unusual activity.

Click here immediately to verify your account: http://192.168.1.100/paypal/verify

If you don't verify within 24 hours, your account will be permanently closed.

We detected a wire transfer of $5,000. Please confirm your social security number.

Best regards,
PayPal Security Team`;

const SAMPLE_LEGITIMATE = `From: notifications@github.com
To: developer@company.com
Subject: Pull Request Merged
Received-SPF: pass
DKIM-Signature: v=1; a=rsa-sha256; d=github.com
Authentication-Results: dkim=pass

Hi Developer,

Your pull request #123 has been successfully merged into main branch.

View changes: https://github.com/repo/pull/123

Thank you for your contribution!

GitHub Team`;

export const SampleEmails: React.FC<SampleEmailsProps> = ({ onSelectSample }) => {
  return (
    <div className="mb-6">
      <p className="text-gray-700 mb-3 font-medium">Try sample emails:</p>
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => onSelectSample(SAMPLE_PHISHING)}
          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium"
        >
          🚨 Phishing Email
        </button>
        <button
          onClick={() => onSelectSample(SAMPLE_LEGITIMATE)}
          className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition font-medium"
        >
          ✅ Legitimate Email
        </button>
      </div>
    </div>
  );
};