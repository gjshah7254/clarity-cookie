'use client';

import React, { useState, useEffect } from 'react';
import { GDPR_COUNTRIES } from '@/utils/constants';

// Declare Microsoft Clarity types
interface ClarityConsentData {
  analytics_storage: 'GRANTED' | 'DENIED';
  ad_storage: 'GRANTED' | 'DENIED';
}

// Declare Microsoft Clarity as a global function
declare global {
  interface Window {
    clarity: (action: string, data?: ClarityConsentData) => void;
  }
}

export default function ClarityCookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    checkAndShowBanner();
  }, []);

  const checkAndShowBanner = async () => {
    try {
      console.log('=== Clarity Cookie Banner Check ===');
      
      // Check if user has already made a choice in this session
      const clarityChoice = sessionStorage.getItem('clarityCookieChoice');
      console.log('Existing choice:', clarityChoice);
      
      if (clarityChoice) {
        // User already made a choice, don't show banner
        console.log('User already made a choice - hiding banner');
        setShowBanner(false);
        setIsChecking(false);
        return;
      }

      // Check if country has been detected in this session
      let countryCode = sessionStorage.getItem('userCountryCode');
      console.log('Cached country code:', countryCode);
      
      if (!countryCode) {
        // First load - fetch geolocation data
        console.log('Fetching geolocation data...');
        
        try {
          const response = await fetch('https://www.ird.govt.nz/cdn-cgi/trace');
          const text = await response.text();
          
          // Parse the response to extract country code
          const lines = text.split('\n');
          const locLine = lines.find(line => line.startsWith('loc='));
          
          if (locLine) {
            countryCode = locLine.split('=')[1].trim();
            // Store country code in session
            sessionStorage.setItem('userCountryCode', countryCode);
            console.log('Detected country code:', countryCode);
          }
        } catch (error) {
          console.error('Error fetching geolocation:', error);
          // Default to not showing banner if geolocation fails
          sessionStorage.setItem('userCountryCode', 'UNKNOWN');
          setShowBanner(false);
          setIsChecking(false);
          return;
        }
      }

      // Show banner only if user is from a GDPR country
      const isGDPRCountry = GDPR_COUNTRIES.includes(countryCode as typeof GDPR_COUNTRIES[number]);
      console.log('Country check - Code:', countryCode, 'Is GDPR country?', isGDPRCountry);
      
      if (isGDPRCountry) {
        console.log('✅ User is from GDPR region (' + countryCode + ') - showing banner');
        setShowBanner(true);
      } else {
        console.log('❌ User is NOT from GDPR region (' + countryCode + ') - hiding banner');
        setShowBanner(false);
      }
      
      setIsChecking(false);
    } catch (error) {
      console.error('Error checking banner status:', error);
      setShowBanner(false);
      setIsChecking(false);
    }
  };

  const handleAccept = () => {
    sessionStorage.setItem('clarityCookieChoice', 'accepted');
    console.log('Clarity Cookie accepted');
    
    // Send consent signal to Microsoft Clarity
    if (typeof window !== 'undefined' && window.clarity) {
      window.clarity('consent', {
        analytics_storage: 'GRANTED',
        ad_storage: 'GRANTED'
      });
      console.log('✅ Microsoft Clarity: Consent GRANTED');
    }
    
    setShowBanner(false);
  };

  const handleReject = () => {
    sessionStorage.setItem('clarityCookieChoice', 'rejected');
    console.log('Clarity Cookie rejected');
    
    // Send consent signal to Microsoft Clarity
    if (typeof window !== 'undefined' && window.clarity) {
      window.clarity('consent', {
        analytics_storage: 'DENIED',
        ad_storage: 'DENIED'
      });
      console.log('❌ Microsoft Clarity: Consent DENIED');
    }
    
    setShowBanner(false);
  };

  const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert(
      'Microsoft Clarity Cookie Policy:\n\n' +
      'What Microsoft Clarity Does:\n' +
      '• Records anonymous session data (page views, clicks, scrolls)\n' +
      '• Creates heatmaps showing where users interact\n' +
      '• Analyzes user behavior to improve website experience\n' +
      '• Uses cookies: _clck (user ID) and _clsk (session ID)\n\n' +
      'Your Privacy:\n' +
      '• No personally identifiable information is collected\n' +
      '• Data is anonymized and aggregated\n' +
      '• Your choice is stored in sessionStorage (clears when browser closes)\n\n' +
      'Learn more: https://clarity.microsoft.com/privacy'
    );
  };

  // Don't render anything while checking or if banner shouldn't be shown
  console.log('Render decision - isChecking:', isChecking, 'showBanner:', showBanner);
  
  if (isChecking || !showBanner) {
    console.log('Not rendering banner (checking or should not show)');
    return null;
  }

  console.log('🎨 RENDERING BANNER');
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-100 dark:bg-gray-800 shadow-2xl z-[100] p-6 md:p-8 border-t-2 border-gray-300 dark:border-gray-700">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Cookie Consent
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          We use <strong>Microsoft Clarity</strong> to understand how you interact with our website. 
          This helps us improve your experience. Clarity uses cookies to collect session data, 
          including page views, clicks, and scroll behavior.
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={handleAccept}
            className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded transition-colors"
          >
            Accept
          </button>
          <button
            onClick={handleReject}
            className="px-6 py-3 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded border-2 border-gray-300 dark:border-gray-600 transition-colors"
          >
            Reject
          </button>
          <a
            href="#"
            onClick={handleLearnMore}
            className="px-4 py-3 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
          >
            Learn more
          </a>
        </div>
      </div>
    </div>
  );
}

