import React from 'react';
import { Link } from 'react-router-dom';

export const TermsConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Terms & Conditions</h1>
        
        <p className="text-sm text-gray-500 mb-8">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing and using MailSecure ("the Service"), you accept and agree to be bound by these 
              Terms and Conditions. If you do not agree, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Description of Service</h2>
            <p>
              MailSecure provides email security analysis including:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>SPF, DKIM, and DMARC validation</li>
              <li>Phishing detection and threat analysis</li>
              <li>Link scanning and safety verification</li>
              <li>Sensitive data detection</li>
              <li>Security scoring and recommendations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. User Responsibilities</h2>
            <p className="mb-2">You agree to:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Use the Service for lawful purposes only</li>
              <li>Only upload emails you have legal right to analyze</li>
              <li>Not upload emails containing illegal content</li>
              <li>Not attempt to circumvent security measures</li>
              <li>Not use the Service to harm others</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Prohibited Uses</h2>
            <p className="mb-2">You may NOT:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>❌ Upload emails without proper authorization</li>
              <li>❌ Use the Service to spam or phish others</li>
              <li>❌ Reverse engineer or copy the Service</li>
              <li>❌ Attempt to overload or disrupt the Service</li>
              <li>❌ Access other users' analysis results</li>
              <li>❌ Scrape or automate requests without permission</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Accuracy of Analysis</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mt-2">
              <p className="font-semibold">⚠️ Important Disclaimer:</p>
              <p className="mt-2">
                While MailSecure uses advanced algorithms for email security analysis, we provide results 
                "as is" without guarantees. The Service:
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>May produce false positives or false negatives</li>
                <li>Should NOT be your only security measure</li>
                <li>Is provided for informational purposes</li>
                <li>Does NOT replace professional security audits</li>
              </ul>
              <p className="mt-2 font-semibold">
                You are solely responsible for decisions based on analysis results.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Intellectual Property</h2>
            <p>
              All content, features, and functionality of MailSecure (including but not limited to software, 
              algorithms, text, graphics, logos) are owned by MailSecure and protected by copyright, trademark, 
              and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Limitation of Liability</h2>
            <p className="font-semibold mb-2">TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>
                MailSecure is provided "AS IS" and "AS AVAILABLE" without warranties of any kind
              </li>
              <li>
                We are NOT liable for any damages arising from use or inability to use the Service
              </li>
              <li>
                We are NOT responsible for security breaches resulting from user actions
              </li>
              <li>
                We are NOT liable for decisions made based on analysis results
              </li>
              <li>
                Our total liability shall not exceed the amount you paid for the Service (if any)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless MailSecure from any claims, damages, or expenses 
              arising from your use of the Service or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Service Availability</h2>
            <p>
              We strive to maintain 99.9% uptime but do NOT guarantee uninterrupted service. We reserve the 
              right to:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>Modify or discontinue features without notice</li>
              <li>Perform maintenance that may cause temporary downtime</li>
              <li>Limit usage to prevent abuse</li>
              <li>Deny service to any user at our discretion</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">10. Data Usage</h2>
            <p>
              By using MailSecure, you grant us permission to:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>Analyze uploaded emails for security threats</li>
              <li>Store analysis metadata (NOT email content) for 30 days</li>
              <li>Use anonymized data to improve threat detection</li>
            </ul>
            <p className="mt-2">
              See our <Link to="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link> for details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">11. Termination</h2>
            <p>
              We may terminate or suspend your access immediately, without notice, for:
            </p>
            <ul className="list-disc ml-6 space-y-2 mt-2">
              <li>Violation of these Terms</li>
              <li>Abusive or fraudulent behavior</li>
              <li>Legal or regulatory requirements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">12. Governing Law</h2>
            <p>
              These Terms are governed by the laws of [Your Jurisdiction]. Any disputes shall be resolved 
              in the courts of [Your Jurisdiction].
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">13. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes are effective immediately upon 
              posting. Continued use constitutes acceptance of modified Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">14. Contact Information</h2>
            <p>
              For questions about these Terms, contact us at:
            </p>
            <p className="mt-2 font-semibold">
              Email: legal@mailsecure.com<br />
              Response Time: Within 5 business days
            </p>
          </section>

          <section className="bg-red-50 border-2 border-red-300 p-6 rounded-xl mt-8">
            <h2 className="text-xl font-semibold mb-3 text-red-800">⚠️ Critical Disclaimers</h2>
            <ul className="space-y-2 text-red-900">
              <li>• MailSecure is a TOOL, not a complete security solution</li>
              <li>• Results are estimates and may contain errors</li>
              <li>• You remain responsible for email security decisions</li>
              <li>• We are NOT liable for damages from phishing/malware</li>
              <li>• Always verify suspicious emails through other channels</li>
            </ul>
          </section>

          <section className="bg-green-50 p-6 rounded-xl mt-8">
            <h2 className="text-xl font-semibold mb-3">Summary</h2>
            <p>
              By using MailSecure, you agree to use it responsibly, understand its limitations, and accept 
              that results are provided "as is" without guarantees. You are responsible for all decisions 
              made based on analysis results.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};