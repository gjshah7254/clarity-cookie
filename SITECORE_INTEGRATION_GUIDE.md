# Sitecore MVC Integration Guide

This guide explains how to move the `ClarityCookieBanner` component from this Next.js project into your Sitecore MVC project.

## 📦 What to Copy

You only need **ONE file**:

```
/src/components/ClarityCookieBanner.tsx
```

This file is completely self-contained and portable.

## 🚀 Integration Steps

### Step 1: Copy the Component File

Copy `ClarityCookieBanner.tsx` to your Sitecore project's React components folder:

```
your-sitecore-project/
  └── src/
      └── components/
          └── ClarityCookieBanner.tsx  ← Copy here
```

### Step 2: Import and Use in Your Sitecore Layout

```tsx
import ClarityCookieBanner from './components/ClarityCookieBanner';

// In your Sitecore layout component
function Layout() {
  return (
    <div>
      {/* Your Sitecore content */}
      
      {/* Add the cookie banner */}
      <ClarityCookieBanner
        targetCountries={[
          'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
          'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
          'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO',
          'GB', 'CH'
        ]}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        clarityProjectId="your_clarity_project_id_here"
        debug={false}
      />
    </div>
  );
}
```

## ⚙️ Configuration Options

### Required Props

```tsx
<ClarityCookieBanner
  // Array of country codes where banner should appear (REQUIRED)
  targetCountries={['DE', 'FR', 'GB', 'IT', 'ES']}
  
  // Geolocation API endpoint (REQUIRED)
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
/>
```

### Optional Props

```tsx
<ClarityCookieBanner
  // ... required props ...
  
  // Microsoft Clarity Project ID (optional)
  clarityProjectId="abc123def456"
  
  // Customize banner text
  title="Cookie Consent"
  message="We use <strong>Microsoft Clarity</strong> to improve your experience..."
  acceptButtonText="Accept"
  rejectButtonText="Reject"
  learnMoreText="Learn more"
  
  // Customize storage keys
  countryStorageKey="userCountryCode"
  choiceStorageKey="clarityCookieChoice"
  
  // Enable debug logging
  debug={true}
  
  // Custom "Learn More" content
  learnMoreContent="Custom detailed privacy policy text..."
/>
```

## 📋 Complete Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `targetCountries` | `string[]` | ✅ Yes | - | Array of ISO 3166-1 alpha-2 country codes |
| `geolocationApiUrl` | `string` | ✅ Yes | - | URL to fetch geolocation data |
| `clarityProjectId` | `string` | ❌ No | `undefined` | Microsoft Clarity Project ID |
| `title` | `string` | ❌ No | `'Cookie Consent'` | Banner title |
| `message` | `string` | ❌ No | Default message | Banner message (supports HTML) |
| `learnMoreContent` | `string` | ❌ No | Default content | Content for "Learn More" dialog |
| `acceptButtonText` | `string` | ❌ No | `'Accept'` | Text for Accept button |
| `rejectButtonText` | `string` | ❌ No | `'Reject'` | Text for Reject button |
| `learnMoreText` | `string` | ❌ No | `'Learn more'` | Text for Learn More link |
| `countryStorageKey` | `string` | ❌ No | `'userCountryCode'` | SessionStorage key for country |
| `choiceStorageKey` | `string` | ❌ No | `'clarityCookieChoice'` | SessionStorage key for choice |
| `debug` | `boolean` | ❌ No | `false` | Enable console logging |

## 🎨 Styling

The component uses Tailwind CSS classes. Make sure your Sitecore project has Tailwind CSS configured, or replace the classes with your own CSS.

### If you DON'T have Tailwind CSS:

Replace the className strings with your own CSS classes:

```tsx
// Change from:
className="fixed bottom-0 left-0 right-0 bg-gray-100 dark:bg-gray-800"

// To your CSS:
className="cookie-banner"
```

Then add your own CSS:

```css
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #f5f5f5;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
  padding: 2rem;
  border-top: 2px solid #e0e0e0;
}
```

## 🔧 TypeScript Support

The component is fully typed. Import the types if needed:

```tsx
import ClarityCookieBanner, { 
  ClarityCookieBannerProps 
} from './components/ClarityCookieBanner';

const bannerConfig: ClarityCookieBannerProps = {
  targetCountries: ['DE', 'FR', 'GB'],
  geolocationApiUrl: 'https://www.ird.govt.nz/cdn-cgi/trace',
  clarityProjectId: 'your_id',
};

<ClarityCookieBanner {...bannerConfig} />
```

## 📝 Sitecore-Specific Example

### Using Sitecore Fields for Configuration

```tsx
import ClarityCookieBanner from './components/ClarityCookieBanner';

function SitecoreLayout({ fields }) {
  // Get configuration from Sitecore fields
  const targetCountries = fields.targetCountries?.value?.split(',') || [];
  const clarityProjectId = fields.clarityProjectId?.value;
  const bannerTitle = fields.bannerTitle?.value;
  const bannerMessage = fields.bannerMessage?.value;
  
  return (
    <div>
      <Placeholder name="main" />
      
      <ClarityCookieBanner
        targetCountries={targetCountries}
        geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
        clarityProjectId={clarityProjectId}
        title={bannerTitle}
        message={bannerMessage}
      />
    </div>
  );
}
```

## 🧪 Testing in Sitecore

To test the component:

1. **Method 1: Browser Console**
   ```javascript
   sessionStorage.clear();
   sessionStorage.setItem('userCountryCode', 'DE'); // Germany
   location.reload();
   ```

2. **Method 2: Enable Debug Mode**
   ```tsx
   <ClarityCookieBanner
     debug={true}
     // ... other props
   />
   ```
   This will log all actions to the console.

## 🔍 Troubleshooting

### Banner Not Appearing

1. Check browser console for errors
2. Enable debug mode: `debug={true}`
3. Verify `targetCountries` includes test country
4. Check sessionStorage: `sessionStorage.getItem('userCountryCode')`

### Clarity Not Tracking

1. Verify `clarityProjectId` is correct
2. Check if Clarity script is loaded (DevTools → Network)
3. Verify consent mode is enabled in Clarity dashboard
4. Check console for Clarity consent logs (with debug mode)

### Styling Issues

1. Ensure Tailwind CSS is configured
2. Or replace Tailwind classes with your CSS
3. Check z-index conflicts with Sitecore components

## 📦 Dependencies

The component requires:
- React 16.8+ (uses hooks)
- TypeScript (optional but recommended)
- Tailwind CSS (or provide custom CSS)

No other external dependencies needed!

## 🌍 Geolocation API

The component uses Cloudflare's trace endpoint via IRD:
- **URL:** `https://www.ird.govt.nz/cdn-cgi/trace`
- **CORS:** Enabled
- **Response:** Plain text with country code

You can use any geolocation API that returns country codes. Just parse the response accordingly in your custom implementation.

## 🔐 Security Considerations

1. **SessionStorage Only:** User choices are stored in sessionStorage, not localStorage
2. **No PII:** No personally identifiable information is collected
3. **HTTPS Only:** Always use HTTPS in production
4. **CORS:** Ensure geolocation API allows CORS from your domain

## 📚 Additional Resources

- [Microsoft Clarity Documentation](https://clarity.microsoft.com/)
- [Consent Mode Guide](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)
- [GDPR Compliance](https://gdpr.eu/)

## ✅ Checklist for Production

Before deploying to Sitecore production:

- [ ] Remove test countries (e.g., Australia) from `targetCountries`
- [ ] Set `debug={false}` or remove it
- [ ] Add your actual Clarity Project ID
- [ ] Test with VPN from different countries
- [ ] Verify Clarity dashboard shows consent data
- [ ] Check banner appearance on mobile devices
- [ ] Test Accept and Reject functionality
- [ ] Verify cookies are set/not set correctly
- [ ] Ensure styling matches your Sitecore theme

## 💬 Support

If you encounter issues:
1. Check the component's TypeScript types for prop requirements
2. Enable debug mode to see console logs
3. Review the GEOLOCATION_DOCUMENTATION.md for detailed behavior

---

**Version:** 1.0.0  
**Last Updated:** October 13, 2025  
**Compatible with:** React 16.8+, Sitecore 10+

