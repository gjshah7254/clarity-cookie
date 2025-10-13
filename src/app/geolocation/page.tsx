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
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Note:</strong> The Clarity Cookie Banner below will only appear if you are browsing from Australia (AU).
            It uses sessionStorage and will remember your choice for this browser session.
          </p>
        </div>
      </div>
    </div>
  );
}

