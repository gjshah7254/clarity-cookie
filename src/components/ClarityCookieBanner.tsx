'use client';

import React, { useState, useEffect } from 'react';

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

/**
 * Props for ClarityCookieBanner component
 */
export interface ClarityCookieBannerProps {
  /**
   * Array of country codes (ISO 3166-1 alpha-2) where the banner should appear
   * @example ['AT', 'BE', 'DE', 'FR', 'GB', 'IT', 'ES']
   */
  targetCountries: string[];
  
  /**
   * URL endpoint to fetch geolocation data
   * @example 'https://www.ird.govt.nz/cdn-cgi/trace'
   */
  geolocationApiUrl: string;
  
  /**
   * Microsoft Clarity Project ID (optional - if not provided, no Clarity signals sent)
   * @example 'abc123def456'
   */
  clarityProjectId?: string;
  
  /**
   * Banner title
   * @default 'Cookie Consent'
   */
  title?: string;
  
  /**
   * Banner message content
   */
  message?: string;
  
  /**
   * "Learn More" detailed content
   */
  learnMoreContent?: string;
  
  /**
   * Text for Accept button
   * @default 'Accept'
   */
  acceptButtonText?: string;
  
  /**
   * Text for Reject button
   * @default 'Reject'
   */
  rejectButtonText?: string;
  
  /**
   * Text for Learn More link
   * @default 'Learn more'
   */
  learnMoreText?: string;
  
  /**
   * SessionStorage key for storing country code
   * @default 'userCountryCode'
   */
  countryStorageKey?: string;
  
  /**
   * SessionStorage key for storing cookie choice
   * @default 'clarityCookieChoice'
   */
  choiceStorageKey?: string;
  
  /**
   * Enable debug console logging
   * @default false
   */
  debug?: boolean;
}

/**
 * ClarityCookieBanner - Portable geolocation-based cookie consent banner
 * 
 * This component can be easily moved to any React project, including Sitecore MVC.
 * All configuration is done via props.
 * 
 * @example
 * ```tsx
 * <ClarityCookieBanner
 *   targetCountries={['AT', 'BE', 'DE', 'FR', 'GB']}
 *   geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
 *   clarityProjectId="your_clarity_project_id"
 * />
 * ```
 */
export default function ClarityCookieBanner({
  targetCountries,
  geolocationApiUrl,
  clarityProjectId,
  title = 'Cookie Consent',
  message = 'We use Microsoft Clarity to understand how you interact with our website. This helps us improve your experience. Clarity uses cookies to collect session data, including page views, clicks, and scroll behavior.',
  learnMoreContent = `Microsoft Clarity Cookie Policy:

What Microsoft Clarity Does:
• Records anonymous session data (page views, clicks, scrolls)
• Creates heatmaps showing where users interact
• Analyzes user behavior to improve website experience
• Uses cookies: _clck (user ID) and _clsk (session ID)

Your Privacy:
• No personally identifiable information is collected
• Data is anonymized and aggregated
• Your choice is stored in sessionStorage (clears when browser closes)

Learn more: https://clarity.microsoft.com/privacy`,
  acceptButtonText = 'Accept',
  rejectButtonText = 'Reject',
  learnMoreText = 'Learn more',
  countryStorageKey = 'userCountryCode',
  choiceStorageKey = 'clarityCookieChoice',
  debug = false,
}: ClarityCookieBannerProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  // Debug logger
  const log = (...args: unknown[]) => {
    if (debug) {
      console.log('[ClarityCookieBanner]', ...args);
    }
  };

  useEffect(() => {
    checkAndShowBanner();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkAndShowBanner = async () => {
    try {
      log('=== Banner Check Started ===');
      
      // Check if user has already made a choice in this session
      const clarityChoice = sessionStorage.getItem(choiceStorageKey);
      log('Existing choice:', clarityChoice);
      
      if (clarityChoice) {
        log('User already made a choice - hiding banner');
        setShowBanner(false);
        setIsChecking(false);
        return;
      }

      // Check if country has been detected in this session
      let countryCode = sessionStorage.getItem(countryStorageKey);
      log('Cached country code:', countryCode);
      
      if (!countryCode) {
        // First load - fetch geolocation data
        log('Fetching geolocation data from:', geolocationApiUrl);
        
        try {
          const response = await fetch(geolocationApiUrl);
          const text = await response.text();
          
          // Parse the response to extract country code
          const lines = text.split('\n');
          const locLine = lines.find(line => line.startsWith('loc='));
          
          if (locLine) {
            countryCode = locLine.split('=')[1].trim();
            // Store country code in session
            sessionStorage.setItem(countryStorageKey, countryCode);
            log('Detected country code:', countryCode);
          }
        } catch (error) {
          console.error('[ClarityCookieBanner] Error fetching geolocation:', error);
          // Default to not showing banner if geolocation fails
          sessionStorage.setItem(countryStorageKey, 'UNKNOWN');
          setShowBanner(false);
          setIsChecking(false);
          return;
        }
      }

      // Show banner only if user is from a target country
      const isTargetCountry = countryCode ? targetCountries.includes(countryCode) : false;
      log('Country check - Code:', countryCode, 'Is target country?', isTargetCountry);
      
      if (isTargetCountry) {
        log('✅ User is from target region (' + countryCode + ') - showing banner');
        setShowBanner(true);
      } else {
        log('❌ User is NOT from target region (' + countryCode + ') - hiding banner');
        setShowBanner(false);
      }
      
      setIsChecking(false);
    } catch (error) {
      console.error('[ClarityCookieBanner] Error checking banner status:', error);
      setShowBanner(false);
      setIsChecking(false);
    }
  };

  const handleAccept = () => {
    sessionStorage.setItem(choiceStorageKey, 'accepted');
    log('Cookie consent accepted');
    
    // Send consent signal to Microsoft Clarity (if configured)
    if (clarityProjectId && typeof window !== 'undefined' && window.clarity) {
      window.clarity('consent', {
        analytics_storage: 'GRANTED',
        ad_storage: 'GRANTED'
      });
      log('✅ Microsoft Clarity: Consent GRANTED');
    }
    
    setShowBanner(false);
  };

  const handleReject = () => {
    sessionStorage.setItem(choiceStorageKey, 'rejected');
    log('Cookie consent rejected');
    
    // Send consent signal to Microsoft Clarity (if configured)
    if (clarityProjectId && typeof window !== 'undefined' && window.clarity) {
      window.clarity('consent', {
        analytics_storage: 'DENIED',
        ad_storage: 'DENIED'
      });
      log('❌ Microsoft Clarity: Consent DENIED');
    }
    
    setShowBanner(false);
  };

  const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert(learnMoreContent);
  };

  // Don't render anything while checking or if banner shouldn't be shown
  log('Render decision - isChecking:', isChecking, 'showBanner:', showBanner);
  
  if (isChecking || !showBanner) {
    log('Not rendering banner');
    return null;
  }

  log('🎨 RENDERING BANNER');
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-100 dark:bg-gray-800 shadow-2xl z-[100] p-6 md:p-8 border-t-2 border-gray-300 dark:border-gray-700">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-3">
          {title}
        </h2>
        <p 
          className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: message }}
        />
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={handleAccept}
            className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded transition-colors"
          >
            {acceptButtonText}
          </button>
          <button
            onClick={handleReject}
            className="px-6 py-3 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded border-2 border-gray-300 dark:border-gray-600 transition-colors"
          >
            {rejectButtonText}
          </button>
          <a
            href="#"
            onClick={handleLearnMore}
            className="px-4 py-3 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
          >
            {learnMoreText}
          </a>
        </div>
      </div>
    </div>
  );
}
