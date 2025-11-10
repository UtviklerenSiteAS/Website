# 🚀 Quick Start - Firebase Setup

## ⚡ 5-Minute Setup

### Step 1: Create Firebase Project (2 minutes)
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Enable Firestore Database (test mode)

### Step 2: Get Your Credentials (1 minute)
1. Project Settings → Your apps → Web icon
2. Copy the config values

### Step 3: Create `.env.local` (1 minute)
Create this file in `Website/utvikleren-site/`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### Step 4: Initialize Data (1 minute)
```bash
cd Website/utvikleren-site
npm run dev
```

Visit: `http://localhost:3000/admin/init`
Click: "Initialize Data"

## ✅ You're Done!

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

---

## 📖 Full Documentation
See `README_FIREBASE.md` for detailed instructions and troubleshooting.

## 🔒 Security Warning
The admin panel is currently unprotected. Add authentication before deploying to production!

