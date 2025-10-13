/**
 * Application constants
 * Centralized location for app-wide constants
 */

export const APP_NAME = 'Clarity Cookie';
export const APP_DESCRIPTION = 'Geolocation-Based Cookie Consent Testing App';

// Geolocation API
export const GEOLOCATION_API_URL = 'https://www.ird.govt.nz/cdn-cgi/trace';

// Target country for cookie banner
export const TARGET_COUNTRY_CODE = 'AU'; // Australia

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
