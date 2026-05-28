import React from 'react';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
        
        <p className="text-sm text-gray-500 mb-8">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Introduction</h2>
            <p>
              MailSecure ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains 
              how we collect, use, and safeguard information when you use our email security analysis service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Information We Collect</h2>
            <p className="mb-2">When you use MailSecure, we collect:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>
                <strong>Email Metadata:</strong> Email headers, sender/recipient addresses, subject lines, 
                timestamps, and authentication records (SPF, DKIM, DMARC)
              </li>
              <li>
                <strong>Analysis Results:</strong> Security scores, threat levels, detected patterns, and 
                link scan results
              </li>
              <li>
                <strong>Technical Data:</strong> IP addresses (from email headers), mail server information, 
                and domain names
              </li>
              <li>
                <strong>Usage Data:</strong> Analysis timestamps, number of analyses performed
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. What We DO NOT Collect</h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>❌ We do NOT permanently store email body content</li>
              <li>❌ We do NOT store email attachments</li>
              <li>❌ We do NOT track your personal browsing behavior</li>
              <li>❌ We do NOT sell your data to third parties</li>
              <li>❌ We do NOT use cookies for advertising</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. How We Use Your Information</h2>
            <p className="mb-2">We use collected information to:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Perform security analysis on emails you submit</li>
              <li>Detect phishing attempts, malware, and suspicious links</li>
              <li>Validate email authentication (SPF, DKIM, DMARC)</li>
              <li>Generate security reports and recommendations</li>
              <li>Improve our threat detection algorithms</li>
              <li>Maintain analysis history for your reference</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Data Retention</h2>
            <p>
              <strong>Analysis Metadata:</strong> We retain email metadata and analysis results for 30 days 
              for historical reference. After 30 days, records are automatically deleted.
            </p>
            <p className="mt-2">
              <strong>Email Content:</strong> Email body content is processed in memory and is NOT stored 
              permanently. It exists only during the analysis session.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Data Security</h2>
            <p>We implement industry-standard security measures:</p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>Encrypted HTTPS connections for all data transmission</li>
              <li>Secure database storage with access controls</li>
              <li>Regular security audits and updates</li>
              <li>No third-party access to your data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Third-Party Services</h2>
            <p>
              We may use third-party services for:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>DNS lookups (for SPF/DKIM/DMARC validation)</li>
              <li>URL safety checks (for link scanning)</li>
            </ul>
            <p className="mt-2">
              These services do NOT receive personally identifiable information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. Your Rights (GDPR Compliance)</h2>
            <p className="mb-2">You have the right to:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li><strong>Access:</strong> Request a copy of your analysis data</li>
              <li><strong>Deletion:</strong> Request immediate deletion of your analysis history</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Portability:</strong> Receive your data in a machine-readable format</li>
              <li><strong>Withdraw Consent:</strong> Stop using the service at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Children's Privacy</h2>
            <p>
              MailSecure is not intended for users under 13 years of age. We do not knowingly collect 
              information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. The "Last Updated" date at the top indicates 
              when changes were last made. Continued use of the service after changes constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">11. Contact Us</h2>
            <p>
              For privacy-related questions or to exercise your rights, contact us at:
            </p>
            <p className="mt-2 font-semibold">
              Email: privacy@mailsecure.com<br />
              Response Time: Within 48 hours
            </p>
          </section>

          <section className="bg-blue-50 p-6 rounded-xl mt-8">
            <h2 className="text-xl font-semibold mb-3">Summary of Key Points</h2>
            <ul className="space-y-2">
              <li>✅ We analyze emails for security threats</li>
              <li>✅ We store metadata, NOT email content</li>
              <li>✅ Data is retained for 30 days maximum</li>
              <li>✅ We do NOT sell your data</li>
              <li>✅ You can request deletion anytime</li>
              <li>✅ We comply with GDPR regulations</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};