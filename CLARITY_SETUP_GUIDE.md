# Microsoft Clarity Setup Guide

This guide will help you integrate Microsoft Clarity with this app and test the consent mode functionality.

## 📋 Prerequisites

- A Microsoft account (free)
- This app running locally or deployed

## 🚀 Step-by-Step Setup

### Step 1: Create a Microsoft Clarity Account

1. Visit [https://clarity.microsoft.com/](https://clarity.microsoft.com/)
2. Click **"Sign In"** or **"Get Started"**
3. Sign in with your Microsoft account (or create one)

### Step 2: Create a New Project

1. Click **"Add new project"**
2. Fill in project details:
   - **Name**: `Clarity Cookie Consent Demo` (or your preferred name)
   - **Website URL**: `http://localhost:3000` (for local testing) or your production URL
   - **Category**: Select relevant category
3. Click **"Add new project"**
4. You'll get a **Project ID** (looks like: `abcdef1234`) - **Copy this!**

### Step 3: Enable Consent Mode

**Important:** This step ensures Clarity respects user consent!

1. In your Clarity project, go to **Settings** (gear icon)
2. Navigate to **Setup** section
3. Find **"Cookie consent"** setting
4. **Turn OFF** the toggle for "Set cookies by default"
5. Click **"Save"**

This ensures Clarity will wait for a consent signal before setting cookies.

Reference: [Microsoft Clarity Consent Mode Documentation](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)

### Step 4: Add Project ID to Your App

1. In your project root, create a file named `.env.local`:

```bash
# Create the file
touch .env.local
```

2. Open `.env.local` and add your Project ID:

```bash
NEXT_PUBLIC_CLARITY_PROJECT_ID=abcdef1234
```

Replace `abcdef1234` with your actual Project ID from Step 2.

**Important:** 
- ✅ DO commit `.env.local.example` to git
- ❌ DO NOT commit `.env.local` to git (it's in .gitignore)

### Step 5: Restart Development Server

If your dev server is running, restart it:

```bash
# Stop the server (Ctrl+C)
# Then start again
npm run dev
```

The Clarity script will now load on your site!

## 🧪 Testing the Integration

### Test 1: Verify Clarity Script Loads

1. Open your browser to `http://localhost:3000`
2. Open DevTools (F12) → **Network** tab
3. Filter by "clarity.ms"
4. You should see requests to Clarity's servers

### Test 2: Simulate Australian User & Test Banner

1. Navigate to `http://localhost:3000/geolocation`
2. Click the green button **"🇦🇺 Set to Australia (Show Banner)"**
3. Page reloads → Cookie banner appears at bottom
4. You're now ready to test!

### Test 3: Accept Cookies

1. With banner visible, click **"Accept"** button
2. Banner disappears
3. Open DevTools Console (F12)
4. You should see: `✅ Microsoft Clarity: Consent GRANTED`

### Test 4: Verify Consent Signal

Run this in browser console:

```javascript
clarity('metadata', (d, upgrade, consent) => {
  console.log('consentStatus:', consent);
}, false, true, true);
```

Expected output:
```javascript
{
  analytics_storage: "GRANTED",
  ad_storage: "GRANTED"
}
```

### Test 5: Check Cookies Are Set

1. Open DevTools → **Application** tab → **Cookies**
2. Look for cookies from your domain
3. You should see:
   - `_clck` - Clarity user ID
   - `_clsk` - Clarity session ID

✅ **Success!** Clarity is now tracking with consent!

### Test 6: Test Reject Scenario

1. Clear session: Click **"🔄 Clear All Session Data & Restart"**
2. Page reloads
3. Click **"🇦🇺 Set to Australia"** again
4. Banner appears
5. Click **"Reject"** button
6. Check console: `❌ Microsoft Clarity: Consent DENIED`
7. Check cookies: NO `_clck` or `_clsk` cookies should exist

## 📊 Viewing Data in Clarity Dashboard

1. Go back to [https://clarity.microsoft.com/](https://clarity.microsoft.com/)
2. Select your project
3. Navigate to **Dashboard**
4. Wait 2-3 minutes for data to appear
5. You should see:
   - Session recordings
   - Heatmaps
   - User behavior data

**Note:** Only sessions where users accepted consent will be fully tracked!

## 🔍 Verification Checklist

Use this checklist to ensure everything is working:

- [ ] Clarity Project created
- [ ] Consent Mode enabled (cookies OFF by default) in Clarity dashboard
- [ ] Project ID added to `.env.local`
- [ ] Dev server restarted
- [ ] Clarity script loads (check Network tab)
- [ ] Banner shows for AU users
- [ ] Accepting sends `GRANTED` signal (check console)
- [ ] `_clck` and `_clsk` cookies set after accept
- [ ] Rejecting sends `DENIED` signal (check console)
- [ ] NO cookies set after reject
- [ ] Data appears in Clarity dashboard (within 2-3 minutes)

## ⚠️ Troubleshooting

### Issue: Clarity script not loading

**Symptoms:** No network requests to clarity.ms

**Solutions:**
- Check `.env.local` exists and has correct Project ID
- Verify env variable name: `NEXT_PUBLIC_CLARITY_PROJECT_ID`
- Ensure Project ID is exactly 10 characters
- Restart dev server: `npm run dev`

### Issue: Banner not showing

**Symptoms:** No banner appears even after setting country to AU

**Solutions:**
- Check browser console for errors
- Run: `sessionStorage.getItem('userCountryCode')` - should return 'AU'
- Clear session and try again
- Check that `ClarityCookieBanner` component is in layout.tsx

### Issue: Consent signal not being sent

**Symptoms:** Console shows no "Consent GRANTED/DENIED" message

**Solutions:**
- Check browser console for JavaScript errors
- Verify `window.clarity` is defined: `console.log(typeof window.clarity)`
- Wait 2-3 seconds after page load for Clarity to initialize
- Check Network tab for Clarity API calls

### Issue: Cookies still being set after rejection

**Symptoms:** `_clck` or `_clsk` cookies exist after clicking Reject

**Solutions:**
- Clear ALL browser cookies
- Verify Consent Mode is enabled in Clarity dashboard (Settings → Setup → Cookie consent OFF)
- Check console shows consent status correctly
- Try in incognito/private browsing mode

### Issue: Data not showing in Clarity dashboard

**Symptoms:** No sessions visible in Clarity

**Solutions:**
- Wait 2-3 minutes (Clarity has processing delay)
- Verify you clicked "Accept" on the banner
- Check cookies were set (`_clck`, `_clsk`)
- Ensure Project ID in `.env.local` matches dashboard
- Check browser isn't blocking third-party scripts
- Try disabling ad blockers

## 🎯 Quick Reference

### Environment Variable
```bash
NEXT_PUBLIC_CLARITY_PROJECT_ID=your_project_id
```

### Console Commands

**Check consent status:**
```javascript
clarity('metadata', (d, upgrade, consent) => {
  console.log('consentStatus:', consent);
}, false, true, true);
```

**Check stored country:**
```javascript
console.log(sessionStorage.getItem('userCountryCode'));
```

**Check stored choice:**
```javascript
console.log(sessionStorage.getItem('clarityCookieChoice'));
```

**Set to Australia:**
```javascript
sessionStorage.clear();
sessionStorage.setItem('userCountryCode', 'AU');
location.reload();
```

**Clear everything:**
```javascript
sessionStorage.clear();
location.reload();
```

## 📚 Additional Resources

- [Microsoft Clarity Homepage](https://clarity.microsoft.com/)
- [Clarity Consent Mode Documentation](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode)
- [Clarity Setup Guide](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup)
- [Cookie Consent FAQ](https://learn.microsoft.com/en-us/clarity/setup-and-installation/cookie-consent-faq)

## 💡 Tips

1. **Use Incognito Mode** for testing to avoid cached data
2. **Check Console First** - Most issues show errors in console
3. **Wait for Initialization** - Clarity takes 1-2 seconds to load
4. **Test Both Scenarios** - Always test Accept AND Reject
5. **Verify in Dashboard** - Final confirmation data is being collected

## ✅ Success Criteria

You've successfully integrated Clarity when:

1. ✅ Script loads without errors
2. ✅ Banner shows for AU users only
3. ✅ Accept sends GRANTED signal
4. ✅ Reject sends DENIED signal
5. ✅ Cookies set only after accept
6. ✅ Data appears in dashboard
7. ✅ Build completes without errors

Congratulations! You now have a fully functional, privacy-compliant analytics setup! 🎉

---

**Need Help?** Check the main [README.md](./README.md) and [GEOLOCATION_DOCUMENTATION.md](./GEOLOCATION_DOCUMENTATION.md) for more details.

