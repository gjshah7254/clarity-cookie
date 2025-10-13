'use client';

import Link from 'next/link';

export default function Home() {
  const handleClearSession = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.clear();
      alert('Session storage cleared! Page will reload.');
      window.location.reload();
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            🌍 Clarity Cookie
          </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
          Geolocation-Based Cookie Consent Testing App
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Featuring Microsoft Clarity integration with full Consent Mode support
        </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            What is this?
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            This is a demonstration app for testing a smart cookie consent banner that uses 
            geolocation to determine when to show the consent prompt. The banner is designed 
            to appear for users from <strong>GDPR regions</strong> (EU, UK, Switzerland, Iceland, Liechtenstein, Norway).
          </p>

          <div className="bg-teal-50 dark:bg-teal-900/20 border-l-4 border-teal-500 p-6 mb-8 rounded-r-lg">
            <h3 className="text-lg font-semibold text-teal-900 dark:text-teal-300 mb-2">
              🍪 How It Works
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✅ Detects user&apos;s country automatically via IP address</li>
              <li>✅ Shows cookie banner only to users from GDPR regions (32 countries)</li>
              <li>✅ Stores preferences in sessionStorage (session-only)</li>
              <li>✅ Privacy-compliant with clear opt-out options</li>
              <li>✅ No tracking before user consent</li>
              <li>✅ Microsoft Clarity integration with official Consent API</li>
            </ul>
          </div>

          {/* CTA Section */}
          <div className="space-y-4">
            <Link
              href="/geolocation"
              className="block w-full bg-teal-600 hover:bg-teal-700 text-white text-center font-semibold py-4 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              🚀 Test Geolocation & Cookie Banner
            </Link>
            
            <button
              onClick={handleClearSession}
              className="block w-full bg-red-600 hover:bg-red-700 text-white text-center font-semibold py-4 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              🔄 Clear Session & Restart Testing
            </button>
            
            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
              Use the Clear Session button to reset all preferences and start fresh
            </div>
          </div>
        </div>

        {/* Testing Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold text-yellow-900 dark:text-yellow-300 mb-3">
            🧪 How to Test
          </h3>
          
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-gray-200 mb-2">
              Method 1: Use the Browser Console
            </h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              To simulate a GDPR country user and see the cookie banner, open your browser console and run:
            </p>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono text-sm">
{`sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'DE'); // Germany
location.reload();`}
            </pre>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Try other GDPR countries: FR (France), GB (UK), ES (Spain), IT (Italy), NL (Netherlands), etc.
            </p>
          </div>

          <div className="pt-4 border-t border-yellow-200 dark:border-yellow-700">
            <h4 className="font-semibold text-gray-900 dark:text-gray-200 mb-2">
              Method 2: Quick Test Buttons (On Geolocation Page)
            </h4>
            <p className="text-gray-700 dark:text-gray-300">
              Visit the geolocation page for quick-action buttons to simulate GDPR and non-GDPR countries
              with one click!
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            📖 For detailed documentation, see{' '}
            <a 
              href="https://github.com/yourusername/clarity-consent-cookie/blob/main/GEOLOCATION_DOCUMENTATION.md"
              className="text-teal-600 dark:text-teal-400 hover:underline font-medium"
            >
              GEOLOCATION_DOCUMENTATION.md
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
