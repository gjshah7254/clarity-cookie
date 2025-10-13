/**
 * Portable Cookie Consent Banner Component
 * 
 * This file exports the ClarityCookieBanner component that can be
 * easily moved to other React projects, including Sitecore MVC.
 */

export { default as ClarityCookieBanner } from './ClarityCookieBanner';
export type { ClarityCookieBannerProps } from './ClarityCookieBanner';

// Export default GDPR country list as a convenience
export const GDPR_COUNTRIES = [
  // EU Member States (27)
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // EEA Countries (not in EU)
  'IS', 'LI', 'NO',
  // Additional
  'GB', 'CH',
  // Testing
  'AU', // Remove this in production
] as const;

