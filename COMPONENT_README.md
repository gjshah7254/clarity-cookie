# 📦 Portable Cookie Consent Banner Component

## What You Need to Move to Sitecore

### ✅ Files to Copy (Only 1 File!)

```
src/components/ClarityCookieBanner.tsx  ← THIS IS ALL YOU NEED!
```

That's it! Just **one file** - completely self-contained.

---

## 🚀 Quick Start for Sitecore

### Step 1: Copy the File

Copy `ClarityCookieBanner.tsx` to your Sitecore project:

```
your-sitecore-project/src/components/ClarityCookieBanner.tsx
```

### Step 2: Import and Use

```tsx
import ClarityCookieBanner from './components/ClarityCookieBanner';

// In your layout component:
<ClarityCookieBanner
  targetCountries={['DE', 'FR', 'GB', 'IT', 'ES', 'NL']}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  clarityProjectId="your_clarity_project_id"
/>
```

### Step 3: Done! 🎉

That's all you need. The component handles everything:
- ✅ Geolocation detection
- ✅ Country checking
- ✅ Session storage
- ✅ Microsoft Clarity consent signals
- ✅ User interaction (Accept/Reject)

---

## 🎯 Props Reference

### Required Props

| Prop | Type | Description | Example |
|------|------|-------------|---------|
| `targetCountries` | `string[]` | Countries where banner appears | `['DE', 'FR', 'GB']` |
| `geolocationApiUrl` | `string` | API to detect user country | `'https://www.ird.govt.nz/cdn-cgi/trace'` |

### Optional Props (Commonly Used)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `clarityProjectId` | `string` | `undefined` | Your Microsoft Clarity ID |
| `debug` | `boolean` | `false` | Enable console logs |
| `title` | `string` | `'Cookie Consent'` | Banner title |
| `message` | `string` | Default message | Banner message |
| `acceptButtonText` | `string` | `'Accept'` | Accept button text |
| `rejectButtonText` | `string` | `'Reject'` | Reject button text |

See `ClarityCookieBannerProps` interface in the component for all props.

---

## 📝 Copy-Paste Templates

### Template 1: GDPR Countries (Production Ready)

```tsx
<ClarityCookieBanner
  targetCountries={[
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
    'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
    'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
    'IS', 'LI', 'NO', 'GB', 'CH'
  ]}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  clarityProjectId="YOUR_CLARITY_ID"
/>
```

### Template 2: Custom Text

```tsx
<ClarityCookieBanner
  targetCountries={['DE', 'FR', 'GB']}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  title="Privacy Notice"
  message="We use analytics to improve your experience. Please accept our policy."
  acceptButtonText="I Agree"
  rejectButtonText="No Thanks"
/>
```

### Template 3: Sitecore Fields

```tsx
<ClarityCookieBanner
  targetCountries={fields.countries.value.split(',')}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  clarityProjectId={fields.clarityId.value}
  title={fields.bannerTitle.value}
  message={fields.bannerMessage.value}
/>
```

---

## 🔍 Testing

### Test with Browser Console

```javascript
// Simulate German user
sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'DE');
location.reload();
```

### Test with Debug Mode

```tsx
<ClarityCookieBanner
  targetCountries={['DE', 'FR', 'GB']}
  geolocationApiUrl="https://www.ird.govt.nz/cdn-cgi/trace"
  debug={true}  // ← See console logs
/>
```

---

## 📚 Full Documentation

- **Integration Guide:** `SITECORE_INTEGRATION_GUIDE.md`
- **Code Examples:** `SITECORE_EXAMPLE.tsx`
- **Technical Details:** `GEOLOCATION_DOCUMENTATION.md`

---

## ✅ Pre-Flight Checklist for Sitecore

Before deploying:

1. ✅ Copy `ClarityCookieBanner.tsx` to your project
2. ✅ Add your Clarity Project ID
3. ✅ Configure `targetCountries` (remove 'AU' if testing)
4. ✅ Set `debug={false}` for production
5. ✅ Test with different countries
6. ✅ Verify Clarity dashboard receives consent signals
7. ✅ Check styling matches your Sitecore theme

---

## 🎨 Styling

The component uses **Tailwind CSS** classes. Options:

### Option 1: Use Tailwind (Recommended)
Ensure your Sitecore project has Tailwind CSS configured.

### Option 2: Replace with Your CSS
Edit the component and replace `className` values with your own CSS classes.

Example:
```tsx
// Change from:
className="fixed bottom-0 left-0 right-0 bg-gray-100"

// To:
className="cookie-banner"
```

---

## 🔒 Privacy & Compliance

- ✅ **Session Storage Only:** No persistent tracking
- ✅ **No PII:** No personal data collected
- ✅ **GDPR Compliant:** Respects user consent
- ✅ **Transparent:** Clear messaging about Clarity usage
- ✅ **Reversible:** Users can reject cookies

---

## 💡 Pro Tips

1. **Store countries in Sitecore:** Use a multi-line field for easy editing
2. **Multi-language:** Pass translated text via props
3. **A/B Testing:** Vary message text based on Sitecore personalization
4. **Analytics:** Track Accept/Reject rates in your own analytics
5. **Custom Styling:** Override Tailwind classes with your design system

---

## 🆘 Common Issues

### Banner Not Showing
- Check `targetCountries` includes your test country
- Enable `debug={true}` to see console logs
- Check sessionStorage: `sessionStorage.getItem('userCountryCode')`

### Clarity Not Working
- Verify `clarityProjectId` is correct
- Check Clarity script is loaded (Network tab)
- Ensure Consent Mode is enabled in Clarity dashboard

### Styling Broken
- Ensure Tailwind CSS is available
- Or replace Tailwind classes with your CSS
- Check z-index doesn't conflict with Sitecore UI

---

## 📊 What the Component Does

```mermaid
graph TD
    A[Page Load] --> B[Check SessionStorage]
    B --> C{Choice Made?}
    C -->|Yes| D[Hide Banner]
    C -->|No| E[Fetch Geolocation]
    E --> F[Get Country Code]
    F --> G{In Target Countries?}
    G -->|Yes| H[Show Banner]
    G -->|No| D
    H --> I[User Clicks Accept/Reject]
    I --> J[Store Choice]
    I --> K[Send Clarity Signal]
    K --> D
```

---

**Questions?** Check `SITECORE_INTEGRATION_GUIDE.md` for detailed answers.

**Version:** 1.0.0  
**React Version Required:** 16.8+  
**TypeScript:** Supported  
**Dependencies:** None (except React)

