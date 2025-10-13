'use client';

import React, { useState, useEffect } from 'react';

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

      // Show banner only if user is from Australia
      console.log('Country check - Code:', countryCode, 'Is AU?', countryCode === 'AU');
      
      if (countryCode === 'AU') {
        console.log('✅ User is from Australia - showing banner');
        setShowBanner(true);
      } else {
        console.log('❌ User is NOT from Australia (' + countryCode + ') - hiding banner');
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
    setShowBanner(false);
  };

  const handleReject = () => {
    sessionStorage.setItem('clarityCookieChoice', 'rejected');
    console.log('Clarity Cookie rejected');
    setShowBanner(false);
  };

  const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert(
      'Clarity Cookie Policy:\n\n' +
      'This site uses Microsoft Clarity to understand how you use our site.\n\n' +
      '• Session recording and analytics\n' +
      '• Heat maps and user behavior tracking\n' +
      '• Helps us improve user experience\n' +
      '• No personally identifiable information is collected\n\n' +
      'Your choice will be remembered for this browser session.'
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
          Cookie Policy
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          We use some essential cookies to improve your experience. We&apos;d like to set analytics 
          cookies to remember your settings and understand how you use our site to improve it.
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={handleAccept}
            className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded transition-colors"
          >
            Accept all
          </button>
          <button
            onClick={handleReject}
            className="px-6 py-3 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded border-2 border-gray-300 dark:border-gray-600 transition-colors"
          >
            Reject all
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

