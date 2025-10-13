/**
 * SITECORE INTEGRATION EXAMPLE
 * 
 * This file shows exactly how to use the ClarityCookieBanner component
 * in your Sitecore MVC project.
 * 
 * Copy this pattern into your Sitecore layout component.
 */

import React from 'react';
import ClarityCookieBanner from './components/ClarityCookieBanner';

// ============================================
// EXAMPLE 1: Basic Usage (Minimal Configuration)
// ============================================
export function BasicExample() {
  return (
    <div>
      {/* Your Sitecore content here */}
      
      <ClarityCookieBanner
        // REQUIRED: List of countries where banner should appear
        targetCountries={['DE', 'FR', 'GB', 'IT', 'ES', 'NL']}
        
        // REQUIRED: Geolocation API endpoint
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
      />
    </div>
  );
}

// ============================================
// EXAMPLE 2: Full GDPR Countries with Clarity
// ============================================
export function FullGDPRExample() {
  return (
    <div>
      {/* Your Sitecore content here */}
      
      <ClarityCookieBanner
        // All GDPR countries (EU 27 + EEA + UK + CH)
        targetCountries={[
          'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
          'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
          'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', // EU 27
          'IS', 'LI', 'NO', // EEA
          'GB', 'CH' // UK + Switzerland
        ]}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        
        // Your Microsoft Clarity Project ID
        clarityProjectId="your_clarity_project_id_here"
        
        // Enable debug logging in development
        debug={process.env.NODE_ENV === 'development'}
      />
    </div>
  );
}

// ============================================
// EXAMPLE 3: Custom Text and Styling
// ============================================
export function CustomTextExample() {
  return (
    <div>
      {/* Your Sitecore content here */}
      
      <ClarityCookieBanner
        targetCountries={['DE', 'FR', 'GB']}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        
        // Custom banner text
        title="Privacy Notice"
        message="We use analytics tools to improve your experience. Please accept our cookie policy to continue."
        acceptButtonText="I Agree"
        rejectButtonText="No Thanks"
        learnMoreText="Privacy Policy"
        
        // Custom learn more content
        learnMoreContent={`
Our Privacy Policy

We use Microsoft Clarity for analytics:
• Anonymous session tracking
• Heatmaps and behavior analysis
• No personal data collected

Your data is protected and anonymized.
        `}
      />
    </div>
  );
}

// ============================================
// EXAMPLE 4: Sitecore Fields Integration
// ============================================
interface SitecoreFields {
  clarityProjectId: { value: string };
  targetCountries: { value: string }; // Comma-separated
  bannerTitle: { value: string };
  bannerMessage: { value: string };
}

export function SitecoreFieldsExample({ fields }: { fields: SitecoreFields }) {
  // Parse Sitecore fields
  const countries = fields.targetCountries?.value?.split(',').map(c => c.trim()) || [];
  
  return (
    <div>
      {/* Your Sitecore placeholders */}
      
      <ClarityCookieBanner
        targetCountries={countries}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        clarityProjectId={fields.clarityProjectId?.value}
        title={fields.bannerTitle?.value}
        message={fields.bannerMessage?.value}
      />
    </div>
  );
}

// ============================================
// EXAMPLE 5: Testing Mode (with Australia)
// ============================================
export function TestingExample() {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  // Add Australia for testing, remove in production
  const countries = [
    'DE', 'FR', 'GB', 'IT', 'ES',
    ...(isDevelopment ? ['AU'] : []) // Only in development
  ];
  
  return (
    <div>
      {/* Your Sitecore content here */}
      
      <ClarityCookieBanner
        targetCountries={countries}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        clarityProjectId="your_clarity_project_id_here"
        debug={isDevelopment}
      />
    </div>
  );
}

// ============================================
// EXAMPLE 6: Multi-language Support
// ============================================
interface Messages {
  [locale: string]: {
    title: string;
    message: string;
    accept: string;
    reject: string;
    learnMore: string;
  };
}

const messages: Messages = {
  'en': {
    title: 'Cookie Consent',
    message: 'We use Microsoft Clarity to improve your experience...',
    accept: 'Accept',
    reject: 'Reject',
    learnMore: 'Learn more'
  },
  'de': {
    title: 'Cookie-Zustimmung',
    message: 'Wir verwenden Microsoft Clarity, um Ihre Erfahrung zu verbessern...',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
    learnMore: 'Mehr erfahren'
  },
  'fr': {
    title: 'Consentement aux cookies',
    message: 'Nous utilisons Microsoft Clarity pour améliorer votre expérience...',
    accept: 'Accepter',
    reject: 'Refuser',
    learnMore: 'En savoir plus'
  }
};

export function MultiLanguageExample({ locale = 'en' }: { locale?: string }) {
  const text = messages[locale] || messages['en'];
  
  return (
    <div>
      {/* Your Sitecore content here */}
      
      <ClarityCookieBanner
        targetCountries={['DE', 'FR', 'GB', 'IT', 'ES']}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        clarityProjectId="your_clarity_project_id_here"
        
        // Localized text
        title={text.title}
        message={text.message}
        acceptButtonText={text.accept}
        rejectButtonText={text.reject}
        learnMoreText={text.learnMore}
      />
    </div>
  );
}

// ============================================
// QUICK COPY-PASTE TEMPLATE
// ============================================

/*
// Copy this into your Sitecore layout:

import ClarityCookieBanner from './components/ClarityCookieBanner';

<ClarityCookieBanner
  targetCountries={['DE', 'FR', 'GB', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH']}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  clarityProjectId="YOUR_CLARITY_PROJECT_ID"
  debug={false}
/>
*/

