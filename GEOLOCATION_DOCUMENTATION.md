# 🌍 Geolocation & Clarity Cookie Banner Documentation

This documentation covers the geolocation page and the Australia-specific Clarity Cookie Banner component.

---

## 📑 Table of Contents

1. [Overview](#overview)
2. [Geolocation Page](#geolocation-page)
3. [Clarity Cookie Banner Component](#clarity-cookie-banner-component)
4. [Technical Details](#technical-details)
5. [Testing Guide](#testing-guide)
6. [Troubleshooting](#troubleshooting)

---

## Overview

### Purpose
- Display user's IP address and country code
- Show a privacy-compliant cookie banner only to Australian users
- Use sessionStorage to remember user preferences during their browser session

### Key Features
- ✅ Automatic geolocation detection
- ✅ Country-specific banner display (Australia only)
- ✅ Session-based preference storage
- ✅ No persistent tracking (clears on browser close)
- ✅ CORS-friendly geolocation API

---

## Geolocation Page

### Location
```
/src/app/geolocation/page.tsx
```

### Access URL
```
http://localhost:3000/geolocation
```

### Features

#### 1. IP Address Detection
- Fetches user's public IP address from IRD's CDN trace endpoint
- Displays in a clean, formatted UI
- Updates automatically on page load

#### 2. Country Code Detection
- Extracts country code (e.g., NZ, AU, US) from geolocation data
- Shows 2-letter ISO country code
- Used to determine if cookie banner should appear

#### 3. Raw Trace Response
- Displays full response from `https://www.ird.govt.nz/cdn-cgi/trace`
- Includes detailed information:
  - IP address
  - Timestamp
  - User agent
  - Country location (loc)
  - TLS version
  - HTTP version
  - And more...

### Component Structure

```tsx
GeolocationPage Component
├── State Management
│   ├── ip (string)
│   ├── country (string)
│   ├── response (string)
│   └── error (string)
├── Data Fetching
│   └── fetchGeolocationData() - Async function
└── UI Rendering
    ├── Back link
    ├── IP Address display
    ├── Country Code display
    ├── Raw trace response
    └── Info notice about banner
```

### Usage Example

```tsx
// The page is automatically available at /geolocation
// No additional setup required

// To link to it from another page:
<Link href="/geolocation">View Geolocation</Link>

// Or as a regular anchor:
<a href="/geolocation">View Geolocation</a>
```

### Styling
- Uses Tailwind CSS utility classes
- Responsive design (mobile-friendly)
- Dark mode support
- Gradient background
- Shadow effects for depth

---

## Clarity Cookie Banner Component

### Location
```
/src/components/ClarityCookieBanner.tsx
```

### Integration
Already integrated globally in `/src/app/layout.tsx`:
```tsx
import ClarityCookieBanner from "@/components/ClarityCookieBanner";

// Inside RootLayout
<body>
  {children}
  <ClarityCookieBanner />
</body>
```

### How It Works

#### 1. Initial Load Flow

```
Page Load
    ↓
Check sessionStorage for 'clarityCookieChoice'
    ↓
    ├─→ Choice exists? → Hide banner → Exit
    └─→ No choice?
        ↓
    Check sessionStorage for 'userCountryCode'
        ↓
        ├─→ Cached? → Use cached value
        └─→ Not cached?
            ↓
        Fetch from https://www.ird.govt.nz/cdn-cgi/trace
            ↓
        Parse country code from response
            ↓
        Store in sessionStorage
            ↓
    Country code === 'AU'?
        ↓
        ├─→ Yes → Show banner
        └─→ No  → Hide banner
```

#### 2. User Interaction Flow

```
Banner Visible (AU users only)
    ↓
User clicks:
    ├─→ "Accept all"
    │   ├─ Store 'clarityCookieChoice' = 'accepted' in sessionStorage
    │   └─ Hide banner
    │
    ├─→ "Reject all"
    │   ├─ Store 'clarityCookieChoice' = 'rejected' in sessionStorage
    │   └─ Hide banner
    │
    └─→ "Learn more"
        ├─ Show alert with detailed info
        └─ Banner remains visible
```

### SessionStorage Keys

| Key | Possible Values | Purpose |
|-----|----------------|---------|
| `userCountryCode` | `'AU'`, `'NZ'`, `'US'`, etc. | Stores detected country code |
| `clarityCookieChoice` | `'accepted'`, `'rejected'` | Stores user's cookie preference |

### Features

#### ✅ Country-Specific Display
- **Shows for:** Australia (AU) only
- **Hidden for:** All other countries (NZ, US, UK, etc.)

#### ✅ Session Persistence
- Uses `sessionStorage` (not `localStorage`)
- Data persists only during browser session
- Automatically cleared when:
  - Browser is closed
  - Tab is closed
  - Session ends

#### ✅ Performance Optimized
- Fetches geolocation only once per session
- Caches country code in sessionStorage
- No repeated API calls on page navigation

#### ✅ Privacy Compliant
- No tracking before user consent
- Clear opt-out option
- Transparent about data usage
- Session-only storage (no long-term tracking)

### Component State

```tsx
interface ComponentState {
  showBanner: boolean;    // Controls visibility
  isChecking: boolean;    // Loading state during detection
}
```

### Console Logging

The component includes extensive console logging for debugging:

```javascript
// Example console output for NZ user:
=== Clarity Cookie Banner Check ===
Existing choice: null
Cached country code: null
Fetching geolocation data...
Detected country code: NZ
Country check - Code: NZ, Is AU? false
❌ User is NOT from Australia (NZ) - hiding banner
Render decision - isChecking: false, showBanner: false
Not rendering banner (checking or should not show)
```

```javascript
// Example console output for AU user:
=== Clarity Cookie Banner Check ===
Existing choice: null
Cached country code: null
Fetching geolocation data...
Detected country code: AU
Country check - Code: AU, Is AU? true
✅ User is from Australia - showing banner
Render decision - isChecking: false, showBanner: true
🎨 RENDERING BANNER
```

### Styling

```tsx
Position: Fixed bottom
Z-index: 100
Background: Gray (light mode), Dark gray (dark mode)
Shadow: Large shadow for prominence
Responsive: Adapts to mobile/tablet/desktop
```

### UI Elements

#### Accept Button
- **Color:** Teal (#0d9488)
- **Action:** Accept cookies, hide banner
- **Storage:** Sets `clarityCookieChoice = 'accepted'`
- **Clarity API:** Sends `{ analytics_storage: 'GRANTED', ad_storage: 'GRANTED' }`

#### Reject Button
- **Color:** White with gray border
- **Action:** Reject cookies, hide banner
- **Storage:** Sets `clarityCookieChoice = 'rejected'`
- **Clarity API:** Sends `{ analytics_storage: 'DENIED', ad_storage: 'DENIED' }`

#### Learn More Link
- **Color:** Teal
- **Action:** Shows detailed cookie policy
- **Behavior:** Banner remains visible

---

## Technical Details

### API Endpoint

```
URL: https://www.ird.govt.nz/cdn-cgi/trace
Method: GET
Response Type: Plain text
CORS: Enabled
```

#### Sample Response
```
fl=46f110
h=www.ird.govt.nz
ip=2404:4408:6a5a:da00:74e7:8592:77a3:9ac2
ts=1760333400.000
visit_scheme=https
uag=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...
colo=AKL
sliver=none
http=http/2
loc=NZ
tls=TLSv1.3
sni=plaintext
warp=off
gateway=off
rbi=off
kex=X25519MLKEM768
```

### Data Extraction Logic

```javascript
// IP Address extraction
const ip = response.substring(
  response.search("ip=") + 3,
  response.search("ts=")
).trim();

// Country Code extraction
const countryCode = response.substring(
  response.search("loc=") + 4,
  response.search("tls=")
).trim();
```

### Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| SessionStorage | ✅ | ✅ | ✅ | ✅ |
| Fetch API | ✅ | ✅ | ✅ | ✅ |
| Async/Await | ✅ | ✅ | ✅ | ✅ |
| Tailwind CSS | ✅ | ✅ | ✅ | ✅ |

---

## Testing Guide

### Test Scenario 1: NZ User (Default)

1. **Clear sessionStorage:**
   ```javascript
   sessionStorage.clear();
   ```

2. **Navigate to page:**
   ```
   http://localhost:3000/geolocation
   ```

3. **Expected Result:**
   - IP and country code displayed
   - Country shows: NZ
   - ❌ **No cookie banner visible**
   - Console shows: "User is NOT from Australia"

### Test Scenario 2: Australian User (Simulated)

Since you can't actually be in Australia, here's how to test:

1. **Clear sessionStorage:**
   ```javascript
   sessionStorage.clear();
   ```

2. **Manually set country code:**
   ```javascript
   sessionStorage.setItem('userCountryCode', 'AU');
   ```

3. **Refresh page**

4. **Expected Result:**
   - ✅ **Cookie banner appears at bottom**
   - Console shows: "User is from Australia - showing banner"

### Test Scenario 3: Accept Cookies

1. Set country to AU (see Scenario 2)
2. Click "Accept all" button
3. **Expected Result:**
   - Banner disappears
   - `sessionStorage.getItem('clarityCookieChoice')` returns `'accepted'`
   - Banner won't show again this session

### Test Scenario 4: Reject Cookies

1. Clear sessionStorage
2. Set country to AU
3. Click "Reject all" button
4. **Expected Result:**
   - Banner disappears
   - `sessionStorage.getItem('clarityCookieChoice')` returns `'rejected'`
   - Banner won't show again this session

### Test Scenario 5: Session Persistence

1. Accept or reject cookies
2. Navigate to other pages (`/`, `/geolocation`)
3. **Expected Result:**
   - Banner doesn't reappear on any page
   - Choice is remembered across navigation

### Test Scenario 6: New Session

1. Accept or reject cookies
2. Close browser completely
3. Reopen browser
4. Visit the site
5. **Expected Result:**
   - sessionStorage is cleared
   - If AU user: Banner appears again
   - Fresh choice required

---

## Troubleshooting

### Issue: Banner showing for non-AU users

**Solution:**
```javascript
// 1. Check sessionStorage
console.log(sessionStorage.getItem('userCountryCode'));

// 2. Should be 'NZ' not 'AU'
// If wrong, clear and reload:
sessionStorage.clear();
location.reload();
```

### Issue: Banner not showing for AU users

**Checklist:**
- [ ] Check console for errors
- [ ] Verify country code: `sessionStorage.getItem('userCountryCode')`
- [ ] Check if choice already made: `sessionStorage.getItem('clarityCookieChoice')`
- [ ] Clear sessionStorage and retry

**Debug commands:**
```javascript
// See all stored values
console.log('Country:', sessionStorage.getItem('userCountryCode'));
console.log('Choice:', sessionStorage.getItem('clarityCookieChoice'));

// Force AU for testing
sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'AU');
location.reload();
```

### Issue: Geolocation API failing

**Possible causes:**
- Network connectivity issues
- IRD website down
- CORS blocked by browser extension
- Ad blocker interference

**Solution:**
```javascript
// Check network tab in DevTools
// Look for fetch to: https://www.ird.govt.nz/cdn-cgi/trace
// Status should be: 200 OK

// If blocked, try:
// 1. Disable ad blockers
// 2. Check browser console for CORS errors
// 3. Try incognito mode
```

### Issue: Banner appears on every page load

**Cause:** SessionStorage not persisting

**Solution:**
```javascript
// 1. Check if browser is in private/incognito mode
// 2. Check browser settings for blocking storage
// 3. Verify no browser extension is clearing storage
// 4. Test in different browser
```

---

## Configuration

### Change Target Country

To show banner for different country (e.g., US instead of AU):

```tsx
// In ClarityCookieBanner.tsx, line ~64
// Change from:
if (countryCode === 'AU') {

// To:
if (countryCode === 'US') {
```

### Change to LocalStorage (Persistent)

To make choice persist across sessions:

```tsx
// Replace all occurrences of:
sessionStorage.getItem
sessionStorage.setItem

// With:
localStorage.getItem
localStorage.setItem
```

⚠️ **Note:** This changes privacy implications - users won't see banner again even after closing browser.

### Customize Banner Text

```tsx
// In ClarityCookieBanner.tsx, line ~122
<p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
  We use some essential cookies to improve your experience...
  {/* Change this text */}
</p>
```

### Customize Learn More Content

```tsx
// In ClarityCookieBanner.tsx, line ~92-102
const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  alert(
    'Clarity Cookie Policy:\n\n' +
    'Your custom policy text here...'
  );
};
```

---

## API Reference

### ClarityCookieBanner Component

#### Props
```typescript
// No props - component is self-contained
```

#### Internal Methods

##### `checkAndShowBanner(): Promise<void>`
- Checks if banner should be displayed
- Fetches geolocation if needed
- Updates component state

##### `handleAccept(): void`
- Stores acceptance in sessionStorage
- Hides banner
- Logs action to console

##### `handleReject(): void`
- Stores rejection in sessionStorage
- Hides banner
- Logs action to console

##### `handleLearnMore(e: MouseEvent): void`
- Prevents default link behavior
- Shows detailed cookie policy
- Keeps banner visible

### GeolocationPage Component

#### Props
```typescript
// No props - Next.js page component
```

#### State
```typescript
const [ip, setIp] = useState<string>('Loading...');
const [country, setCountry] = useState<string>('Loading...');
const [response, setResponse] = useState<string>('Fetching data...');
const [error, setError] = useState<string>('');
```

#### Methods

##### `fetchGeolocationData(): Promise<void>`
- Fetches from IRD trace endpoint
- Parses IP and country
- Updates component state
- Handles errors gracefully

---

## Best Practices

### 1. Don't Clear SessionStorage Programmatically
```tsx
// ❌ Bad - Clears user's choice
sessionStorage.clear();

// ✅ Good - Let browser manage it
// User choice persists naturally during session
```

### 2. Respect User Choice
```tsx
// ✅ Always check if user already made a choice
const choice = sessionStorage.getItem('clarityCookieChoice');
if (choice) {
  // Don't show banner again
  return;
}
```

### 3. Handle API Failures Gracefully
```tsx
// ✅ Good - Fail silently, don't block user
try {
  await fetchGeolocation();
} catch (error) {
  console.error(error);
  // Default to not showing banner
  setShowBanner(false);
}
```

### 4. Provide Clear Information
```tsx
// ✅ Always explain what cookies are used for
// ✅ Provide easy opt-out option
// ✅ Make "Learn more" accessible
```

---

## Files Summary

### Created Files

| File | Purpose | Lines |
|------|---------|-------|
| `/src/components/ClarityCookieBanner.tsx` | Cookie banner component | ~153 |
| `/src/app/geolocation/page.tsx` | Geolocation info page | ~103 |

### Modified Files

| File | Change | Purpose |
|------|--------|---------|
| `/src/app/layout.tsx` | Added ClarityCookieBanner import | Global banner integration |
| `/src/app/page.tsx` | Added geolocation page link | Easy navigation |

---

## Support & Maintenance

### Debug Mode

To enable more verbose logging, the component already includes extensive console logs:
- Country detection process
- Banner visibility decisions
- User interactions
- SessionStorage operations

### Monitoring

Check these metrics:
- Banner acceptance rate
- Banner rejection rate
- Geographic distribution of users
- API success/failure rate

### Future Enhancements

Potential improvements:
- [ ] Add analytics tracking for banner interactions
- [ ] Support multiple countries
- [ ] Add animation for banner appearance
- [ ] Cookie preference management UI
- [ ] A/B testing different banner designs
- [ ] Integration with Microsoft Clarity analytics
- [ ] GDPR compliance enhancements

---

## Microsoft Clarity Integration

### Overview

This app includes full integration with [Microsoft Clarity](https://clarity.microsoft.com/) analytics with proper Consent Mode implementation.

### How It Works

1. **Clarity Script Loads**: Tracking script loads on every page
2. **Consent Mode Enabled**: Clarity waits for consent signal before setting cookies
3. **User Interacts**: User clicks "Accept" or "Reject" on the banner
4. **Consent Signal Sent**: App communicates consent status to Clarity via API
5. **Clarity Responds**: Sets or blocks cookies based on consent

### Setup Instructions

#### 1. Create Clarity Project

1. Visit [https://clarity.microsoft.com/](https://clarity.microsoft.com/)
2. Sign in with Microsoft account
3. Create new project
4. Get your Project ID (10-character alphanumeric)

#### 2. Enable Consent Mode in Clarity

1. Go to Clarity dashboard
2. Select your project
3. Navigate to **Settings** → **Setup**
4. **Turn OFF** "Set cookies by default"
5. This ensures Clarity waits for consent signal

Reference: [Clarity Consent Mode Documentation](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)

#### 3. Add Project ID to App

Create `.env.local` file in project root:

```bash
NEXT_PUBLIC_CLARITY_PROJECT_ID=your_project_id_here
```

**Important:** Never commit `.env.local` to version control!

#### 4. Restart Dev Server

```bash
npm run dev
```

### Consent API Implementation

The banner component uses Microsoft's Consent API:

```typescript
// When user accepts
window.clarity('consent', {
  analytics_storage: 'GRANTED',
  ad_storage: 'GRANTED'
});

// When user rejects
window.clarity('consent', {
  analytics_storage: 'DENIED',
  ad_storage: 'DENIED'
});
```

### Verification

To verify consent is working correctly:

1. Open browser console (F12)
2. Navigate to Console tab
3. Run this command:

```javascript
clarity('metadata', (d, upgrade, consent) => {
  console.log('consentStatus:', consent);
}, false, true, true);
```

**Expected output (After Accept):**
```javascript
{
  analytics_storage: "GRANTED",
  ad_storage: "GRANTED"
}
```

**Expected output (After Reject):**
```javascript
{
  analytics_storage: "DENIED",
  ad_storage: "DENIED"
}
```

### Cookie Behavior

**With Consent (Accepted):**
- ✅ `_clck` cookie is set (Clarity user ID)
- ✅ `_clsk` cookie is set (Clarity session ID)
- ✅ Full analytics tracking enabled
- ✅ Session recordings captured
- ✅ Heatmaps generated

**Without Consent (Rejected):**
- ❌ No `_clck` cookie
- ❌ No `_clsk` cookie
- ❌ Limited analytics (consent-free mode)
- ❌ No session recordings
- ❌ No heatmaps

### Testing Clarity Integration

1. **Set country to Australia:**
   ```javascript
   sessionStorage.clear();
   sessionStorage.setItem('userCountryCode', 'AU');
   location.reload();
   ```

2. **Click "Accept" on banner**

3. **Check browser cookies:**
   - Open DevTools → Application → Cookies
   - Look for `_clck` and `_clsk` cookies

4. **Check Clarity dashboard:**
   - Visit your Clarity project
   - Navigate to Dashboard
   - Wait 2-3 minutes for data to appear
   - Verify session is recorded

### Compliance

This implementation ensures:
- ✅ **GDPR Compliant**: No tracking before consent
- ✅ **CCPA Compliant**: Clear opt-out mechanism
- ✅ **EEA/UK/CH Requirements**: Consent Mode enabled by default for these regions
- ✅ **Transparent**: User knows what they're consenting to
- ✅ **Reversible**: User choice stored in session only

### Troubleshooting

**Issue: Clarity not loading**
- Check `.env.local` has correct Project ID
- Verify Project ID is 10 characters
- Restart dev server after adding env variable

**Issue: Consent not being sent**
- Check browser console for JavaScript errors
- Verify `window.clarity` is defined
- Check network tab for Clarity API calls

**Issue: Cookies still being set after rejection**
- Clear all browser cookies
- Verify Consent Mode is enabled in Clarity dashboard
- Check console for consent status

## License & Compliance

This implementation is designed for:
- ✅ Privacy compliance (GDPR, CCPA)
- ✅ User consent management
- ✅ Transparent data usage
- ✅ Easy opt-out mechanism
- ✅ Microsoft Clarity Consent Mode integration

Ensure compliance with local privacy laws in your region.

---

## Contact & Support

For issues or questions about this implementation:
1. Check console logs for debugging info
2. Review this documentation
3. Test in different browsers
4. Verify sessionStorage functionality

---

**Last Updated:** October 13, 2025  
**Version:** 1.0.0  
**Framework:** Next.js 15.5 + React 19 + TypeScript
