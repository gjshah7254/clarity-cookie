/**
 * Application constants
 * Centralized location for app-wide constants
 */

export const APP_NAME = 'Clarity Cookie';
export const APP_DESCRIPTION = 'Geolocation-Based Cookie Consent Testing App';

// Geolocation API
export const GEOLOCATION_API_URL = 'https://www.ird.govt.nz/cdn-cgi/trace';

// GDPR Countries (EEA + UK + Switzerland)
// European Economic Area (EU 27 + Iceland, Liechtenstein, Norway) + UK + Switzerland
export const GDPR_COUNTRIES = [
  // EU Member States (27)
  'AT', // Austria
  'BE', // Belgium
  'BG', // Bulgaria
  'HR', // Croatia
  'CY', // Cyprus
  'CZ', // Czech Republic
  'DK', // Denmark
  'EE', // Estonia
  'FI', // Finland
  'FR', // France
  'DE', // Germany
  'GR', // Greece
  'HU', // Hungary
  'IE', // Ireland
  'IT', // Italy
  'LV', // Latvia
  'LT', // Lithuania
  'LU', // Luxembourg
  'MT', // Malta
  'NL', // Netherlands
  'PL', // Poland
  'PT', // Portugal
  'RO', // Romania
  'SK', // Slovakia
  'SI', // Slovenia
  'ES', // Spain
  'SE', // Sweden
  // EEA Countries (not in EU)
  'IS', // Iceland
  'LI', // Liechtenstein
  'NO', // Norway
  // Additional Countries with GDPR-like requirements
  'GB', // United Kingdom
  'CH', // Switzerland
  // Temporary: Added for testing purposes
  'AU', // Australia (FOR TESTING ONLY)
] as const;

// SessionStorage keys
export const STORAGE_KEYS = {
  COUNTRY_CODE: 'userCountryCode',
  COOKIE_CHOICE: 'clarityCookieChoice',
} as const;

// Navigation
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/geolocation', label: 'Test Geolocation' },
] as const;
