# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

## 2. Enable Firestore Database

1. In your Firebase project, go to "Firestore Database"
2. Click "Create database"
3. Start in **production mode** or **test mode** (for development)
4. Choose a location

## 3. Get Your Firebase Config

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register your app
5. Copy the firebaseConfig object

## 4. Create Environment Variables

Create a file called `.env.local` in the root of your project with the following:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

Replace the values with your actual Firebase credentials.

## 5. Initialize Sample Data

Run the initialization script to populate your database with sample data:

```bash
npm run init-firebase
```

Or visit: `http://localhost:3000/admin/init` after starting your dev server.

## 6. Security Rules (Important!)

Update your Firestore security rules in Firebase Console:

### For Development (Allow all):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Recommended):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public read, but restrict writes
    match /{document=**} {
      allow read: if true;
      allow write: if false; // Use Firebase Auth for write access
    }
  }
}
```

## 7. Access Admin Panel

Visit `http://localhost:3000/admin` to manage your content.

**Note**: In production, you should add authentication to protect the admin panel!

