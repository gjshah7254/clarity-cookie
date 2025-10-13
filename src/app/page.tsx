import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            🌍 Clarity Cookie
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Geolocation-Based Cookie Consent Testing App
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
            to only appear for users from <strong>Australia (AU)</strong>.
          </p>

          <div className="bg-teal-50 dark:bg-teal-900/20 border-l-4 border-teal-500 p-6 mb-8 rounded-r-lg">
            <h3 className="text-lg font-semibold text-teal-900 dark:text-teal-300 mb-2">
              🍪 How It Works
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✅ Detects user&apos;s country automatically via IP address</li>
              <li>✅ Shows cookie banner only to Australian users</li>
              <li>✅ Stores preferences in sessionStorage (session-only)</li>
              <li>✅ Privacy-compliant with clear opt-out options</li>
              <li>✅ No tracking before user consent</li>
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
            
            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
              Click above to see your IP address, country code, and test the banner
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Geolocation Detection
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Automatically detects your country using Cloudflare&apos;s CDN trace endpoint. 
              Fast, reliable, and CORS-friendly.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">🛡️</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Privacy First
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Uses sessionStorage instead of localStorage. Your choice is only remembered 
              during the current browser session.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Performance Optimized
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Caches geolocation data in session. API is called only once per session, 
              no repeated requests on navigation.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Beautiful UI
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Modern, responsive design with dark mode support. Works seamlessly on 
              mobile, tablet, and desktop.
            </p>
          </div>
        </div>

        {/* Testing Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold text-yellow-900 dark:text-yellow-300 mb-3">
            🧪 How to Test
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            To simulate an Australian user and see the cookie banner, open your browser console and run:
          </p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono text-sm">
{`sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'AU');
location.reload();`}
          </pre>
          <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm">
            The cookie banner will appear at the bottom of the page for Australian users.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            🛠️ Built With
          </h3>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium">
              Next.js 15
            </span>
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium">
              React 19
            </span>
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium">
              Tailwind CSS v4
            </span>
            <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium">
              Cloudflare CDN API
            </span>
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
