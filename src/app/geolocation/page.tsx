'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GeolocationPage() {
  const [ip, setIp] = useState('Loading...');
  const [country, setCountry] = useState('Loading...');
  const [response, setResponse] = useState('Fetching data...');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGeolocationData();
  }, []);

  const handleClearSession = () => {
    sessionStorage.clear();
    alert('✅ Session storage cleared! Page will reload.');
    window.location.reload();
  };

  const handleSetCountry = (countryCode: string, countryName: string, isGDPR: boolean) => {
    sessionStorage.clear();
    sessionStorage.setItem('userCountryCode', countryCode);
    alert(`✅ Country set to ${countryName} (${countryCode})!\n\nThe page will reload. ${isGDPR ? 'Cookie banner WILL appear (GDPR country)!' : 'Cookie banner will NOT appear (non-GDPR country).'}`);
    window.location.reload();
  };

  const fetchGeolocationData = async () => {
    try {
      const res = await fetch('https://www.ird.govt.nz/cdn-cgi/trace');
      const text = await res.text();

      // Display the raw response
      setResponse(text);

      // Get IP address
      const ipMatch = text.substring(
        text.search('ip=') + 3,
        text.search('ts=')
      );
      setIp(ipMatch.trim());

      // Get Country Code
      const countryMatch = text.substring(
        text.search('loc=') + 4,
        text.search('tls=')
      );
      setCountry(countryMatch.trim());
    } catch (err) {
      console.error(err);
      setError('Error loading geolocation data');
      setIp('Error loading IP address');
      setCountry('Error loading country code');
      setResponse('Error: ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            ← Back to Home
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-8 border-b-4 border-blue-500 pb-3">
          Geolocation Country Code and IP Address
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <ul className="space-y-4">
            <li className="p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
              <span className="font-semibold text-gray-900 dark:text-white">
                Your IP Address:
              </span>{' '}
              <span className="text-gray-700 dark:text-gray-300">{ip}</span>
            </li>
            <li className="p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
              <span className="font-semibold text-gray-900 dark:text-white">
                Your IP Country Code:
              </span>{' '}
              <span className="text-gray-700 dark:text-gray-300">{country}</span>
            </li>
          </ul>
        </div>

        <hr className="my-8 border-gray-300 dark:border-gray-600" />

        <h3 className="text-2xl font-semibold text-green-600 dark:text-green-400 mb-4">
          Response from https://www.ird.govt.nz/cdn-cgi/trace :
        </h3>

        <pre className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-x-auto shadow-lg font-mono text-sm leading-relaxed">
          {response}
        </pre>

        {error && (
          <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/20 border-l-4 border-red-600 text-red-700 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-300 mb-2">
            <strong>Note:</strong> The Clarity Cookie Banner appears for users from <strong>GDPR regions</strong>:
          </p>
          <p className="text-xs text-blue-700 dark:text-blue-400 mb-2">
            🇪🇺 EU (27 countries) • 🇬🇧 United Kingdom • 🇨🇭 Switzerland • 🇮🇸 Iceland • 🇱🇮 Liechtenstein • 🇳🇴 Norway
          </p>
          <p className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 p-2 rounded border border-yellow-300 dark:border-yellow-700">
            <strong>⚠️ Testing:</strong> Australia (🇦🇺) is temporarily added to the GDPR list for testing purposes.
          </p>
        </div>

        {/* Testing Controls */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800">
          <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-300 mb-4">
            🧪 Quick Testing Controls
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Test the cookie banner with GDPR and non-GDPR countries:
          </p>
          
          <div className="mb-4">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">✅ GDPR Countries (Banner WILL Show)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                onClick={() => handleSetCountry('DE', 'Germany', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇩🇪 Germany (EU)
              </button>
              
              <button
                onClick={() => handleSetCountry('FR', 'France', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇫🇷 France (EU)
              </button>
              
              <button
                onClick={() => handleSetCountry('GB', 'United Kingdom', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇬🇧 United Kingdom
              </button>
              
              <button
                onClick={() => handleSetCountry('ES', 'Spain', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇪🇸 Spain (EU)
              </button>
              
              <button
                onClick={() => handleSetCountry('IT', 'Italy', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇮🇹 Italy (EU)
              </button>
              
              <button
                onClick={() => handleSetCountry('NL', 'Netherlands', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇳🇱 Netherlands (EU)
              </button>
              
              <button
                onClick={() => handleSetCountry('AU', 'Australia', true)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇦🇺 Australia (TESTING)
              </button>
            </div>
          </div>

          <div className="mb-4 pt-4 border-t border-purple-200 dark:border-purple-700">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">❌ Non-GDPR Countries (Banner Will NOT Show)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                onClick={() => handleSetCountry('US', 'United States', false)}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇺🇸 United States
              </button>
              
              <button
                onClick={() => handleSetCountry('NZ', 'New Zealand', false)}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇳🇿 New Zealand
              </button>
              
              <button
                onClick={() => handleSetCountry('CA', 'Canada', false)}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇨🇦 Canada
              </button>
              
              <button
                onClick={() => handleSetCountry('JP', 'Japan', false)}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                🇯🇵 Japan
              </button>
            </div>
          </div>

          <button
            onClick={handleClearSession}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            🔄 Clear All Session Data & Restart
          </button>

          <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Current Session Data:</strong>
            </p>
            <div className="mt-2 font-mono text-xs text-gray-700 dark:text-gray-300">
              <div>Country Code: <span className="text-purple-600 dark:text-purple-400">{typeof window !== 'undefined' ? sessionStorage.getItem('userCountryCode') || 'Not Set' : 'Loading...'}</span></div>
              <div>Cookie Choice: <span className="text-purple-600 dark:text-purple-400">{typeof window !== 'undefined' ? sessionStorage.getItem('clarityCookieChoice') || 'Not Set' : 'Loading...'}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

