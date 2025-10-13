# 🌍 Clarity Cookie - Geolocation-Based Cookie Consent

A modern Next.js 15 testing application for demonstrating geolocation-based cookie consent functionality. This app showcases how to implement smart cookie banners that only appear for users from specific countries (Australia in this case).

## 🎯 Purpose

This application is specifically built to test and demonstrate:
- **Geolocation detection** using Cloudflare's CDN trace endpoint
- **Country-specific cookie consent banners** (Australia-only)
- **Privacy-compliant session-based storage** for user preferences
- **Real-time IP address and country code display**

## ✨ Key Features

- 🌍 **Automatic Geolocation Detection** - Detects user's country via IP address
- 🍪 **Smart Cookie Banner** - Shows only to Australian users (country code: AU)
- 🔒 **Session-Based Storage** - Uses sessionStorage (clears when browser closes)
- 🎨 **Modern UI** - Beautiful, responsive design with dark mode support
- ⚡ **Performance Optimized** - Caches geolocation data, only fetches once per session
- 🛡️ **Privacy Compliant** - No tracking before consent, clear opt-out options
- 📱 **Fully Responsive** - Works on mobile, tablet, and desktop
- 🌙 **Dark Mode** - Full dark theme support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone and install:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Testing the Cookie Banner

By default, the cookie banner only shows for Australian users. To test it:

1. Open your browser console (F12)
2. Run this code:
   ```javascript
   sessionStorage.clear();
   sessionStorage.setItem('userCountryCode', 'AU');
   location.reload();
   ```
3. The cookie banner will appear at the bottom of the page

## 📁 Project Structure

```
clarity-consent-cookie/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with banner integration
│   │   ├── page.tsx             # Home page (testing instructions)
│   │   ├── geolocation/         # Geolocation demo page
│   │   │   └── page.tsx
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   └── ClarityCookieBanner.tsx  # Cookie banner component
│   ├── lib/
│   │   └── utils.ts             # Utility functions
│   ├── hooks/
│   │   └── use-mounted.ts       # Hydration-safe mount hook
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   └── utils/
│       └── constants.ts         # App constants
├── public/                       # Static assets
├── GEOLOCATION_DOCUMENTATION.md  # Detailed documentation
└── README.md                     # This file
```

## 🧪 How to Use

### 1. View Your Geolocation
Visit the geolocation page to see:
- Your IP address
- Your country code
- Raw API response from Cloudflare

```
http://localhost:3000/geolocation
```

### 2. Test the Cookie Banner

#### Method 1: Simulate Australian User
```javascript
// In browser console
sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'AU');
location.reload();
```

#### Method 2: Test Different Countries
```javascript
// For New Zealand
sessionStorage.setItem('userCountryCode', 'NZ');
location.reload();

// For United States
sessionStorage.setItem('userCountryCode', 'US');
location.reload();
```

### 3. Test User Actions

**Accept Cookies:**
- Click "Accept all" button
- Banner disappears
- Choice stored in sessionStorage
- Won't show again this session

**Reject Cookies:**
- Click "Reject all" button
- Banner disappears
- Choice stored in sessionStorage
- Won't show again this session

**Learn More:**
- Click "Learn more" link
- See detailed cookie policy
- Banner remains visible

### 4. Test Session Persistence

1. Make a choice (accept/reject)
2. Navigate to different pages
3. Banner won't reappear
4. Close browser completely
5. Reopen and visit site
6. Banner appears again (if AU user)

## 🛠️ Tech Stack

- **Framework:** Next.js 15.5.4
- **React:** 19.1.0
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Build Tool:** Turbopack
- **Code Quality:** ESLint + Prettier
- **API:** Cloudflare CDN Trace (IRD endpoint)

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server with Turbopack

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run type-check   # Run TypeScript compiler check
```

## 🔧 Configuration

### Change Target Country

To show banner for different country:

```typescript
// In src/utils/constants.ts
export const TARGET_COUNTRY_CODE = 'US'; // Change from 'AU' to 'US'

// In src/components/ClarityCookieBanner.tsx (line ~64)
if (countryCode === 'US') { // Change from 'AU'
```

### Change to Persistent Storage

To remember choice across sessions:

```typescript
// In ClarityCookieBanner.tsx
// Replace sessionStorage with localStorage
localStorage.setItem('userCountryCode', countryCode);
localStorage.setItem('clarityCookieChoice', 'accepted');
```

⚠️ **Warning:** This changes privacy implications!

### Customize Banner Text

```typescript
// In src/components/ClarityCookieBanner.tsx (line ~122)
<p className="...">
  Your custom message here...
</p>
```

## 📖 Documentation

For complete documentation, see:
- **[GEOLOCATION_DOCUMENTATION.md](./GEOLOCATION_DOCUMENTATION.md)** - Comprehensive guide
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Contribution guidelines

## 🧪 Testing Scenarios

### Scenario 1: Non-Australian User (Default)
```
✅ Expected: No banner appears
✅ Console shows: "User is NOT from Australia"
```

### Scenario 2: Australian User
```
✅ Expected: Banner appears at bottom
✅ Console shows: "User is from Australia - showing banner"
```

### Scenario 3: Accept Cookies
```
✅ Expected: Banner disappears
✅ Storage: clarityCookieChoice = 'accepted'
✅ Persistence: Won't show again this session
```

### Scenario 4: Reject Cookies
```
✅ Expected: Banner disappears
✅ Storage: clarityCookieChoice = 'rejected'
✅ Persistence: Won't show again this session
```

### Scenario 5: New Session
```
✅ Expected: Previous choice cleared
✅ Expected: Banner appears again (if AU)
```

## 🐛 Troubleshooting

### Banner Not Showing for AU Users

1. Check console for errors
2. Verify country code:
   ```javascript
   console.log(sessionStorage.getItem('userCountryCode'));
   ```
3. Check if choice already made:
   ```javascript
   console.log(sessionStorage.getItem('clarityCookieChoice'));
   ```
4. Clear and retry:
   ```javascript
   sessionStorage.clear();
   location.reload();
   ```

### Geolocation API Failing

- Check network connectivity
- Disable ad blockers
- Check browser console for CORS errors
- Try incognito mode
- Check DevTools Network tab for API call

### Banner Appears Every Page Load

- Check if in private/incognito mode
- Verify browser allows sessionStorage
- Check no extension is clearing storage
- Test in different browser

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the Vercel button:
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms
This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## 🔐 Privacy & Compliance

This implementation is designed for:
- ✅ Privacy compliance (GDPR, CCPA)
- ✅ User consent management
- ✅ Transparent data usage
- ✅ Easy opt-out mechanism
- ✅ No tracking before consent
- ✅ Session-only storage (no long-term tracking)

⚠️ **Note:** Ensure compliance with local privacy laws in your region.

## 📊 API Reference

### Geolocation API
```
URL: https://www.ird.govt.nz/cdn-cgi/trace
Method: GET
Response: Plain text
CORS: Enabled
```

Sample response:
```
ip=203.123.45.67
ts=1760333400.000
loc=AU
tls=TLSv1.3
http=http/2
...
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📄 License

MIT

## 🙋 Support

For questions or issues:
1. Check console logs for debugging info
2. Review [GEOLOCATION_DOCUMENTATION.md](./GEOLOCATION_DOCUMENTATION.md)
3. Test in different browsers
4. Verify sessionStorage functionality

---

**Built with ❤️ using Next.js 15, React 19, and TypeScript**

Last Updated: October 13, 2025 | Version: 1.0.0
