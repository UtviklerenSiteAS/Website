# Firebase Integration Guide

Your website is now connected to Firebase! This guide will help you set it up and manage your content.

## 🚀 Quick Start

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "**Add project**" or select an existing project
3. Follow the setup wizard (you can disable Google Analytics if not needed)

### 2. Enable Firestore Database

1. In your Firebase project, click on "**Firestore Database**" in the left sidebar
2. Click "**Create database**"
3. Start in **test mode** for development (you'll update security rules later)
4. Choose a location close to your users (e.g., `europe-west`)

### 3. Register Your Web App

1. In Firebase Console, go to Project Settings (⚙️ icon)
2. Scroll down to "**Your apps**" section
3. Click the web icon `</>`
4. Register your app (give it a nickname like "Utvikleren.site")
5. Copy the `firebaseConfig` object

### 4. Configure Environment Variables

Create a file called `.env.local` in the root of your project:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

Replace the values with your actual Firebase credentials from step 3.

### 5. Initialize Sample Data

Start your development server:

```bash
npm run dev
```

Then visit:
- `http://localhost:3000/admin/init`
- Click "**Initialize Data**" to populate your database with sample content

### 6. Update Firestore Security Rules

In Firebase Console, go to **Firestore Database** → **Rules** tab.

#### Development Rules (Allow all access):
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

#### Production Rules (Public read, no write):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

⚠️ **Important**: For production with admin panel access, you'll need to implement authentication!

---

## 📊 Admin Panel

### Access the Admin Panel

Visit `http://localhost:3000/admin` to manage your content.

### Available Management Pages

1. **Services** (`/admin/services`)
   - Add, edit, or delete services
   - Customize icons (use emojis)
   - Set features and descriptions
   - Control display order

2. **Projects** (`/admin/projects`)
   - Showcase your portfolio
   - Add project details and technologies
   - Choose gradient colors
   - Set display order

3. **Testimonials** (`/admin/testimonials`)
   - Add customer reviews
   - Set ratings (1-5 stars)
   - Include customer name and role
   - Control display order

4. **Stats** (`/admin/stats`)
   - Update homepage statistics
   - Edit values and labels
   - Control display order

5. **Why Choose Us** (`/admin/why-choose-us`)
   - Edit your value propositions
   - Update titles and descriptions
   - Control display order

---

## 📁 Project Structure

```
Website/utvikleren-site/
├── app/
│   ├── page.tsx                    # Main homepage (now using Firebase)
│   └── admin/                      # Admin panel
│       ├── page.tsx                # Admin dashboard
│       ├── init/page.tsx           # Data initialization
│       ├── services/page.tsx       # Manage services
│       ├── projects/page.tsx       # Manage projects
│       ├── testimonials/page.tsx   # Manage testimonials
│       ├── stats/page.tsx          # Manage stats
│       └── why-choose-us/page.tsx  # Manage value props
├── lib/
│   ├── firebase.ts                 # Firebase configuration
│   ├── firestore.ts                # Firestore CRUD operations
│   └── types.ts                    # TypeScript types
├── hooks/
│   └── useFirestoreData.ts         # React hooks for data fetching
└── .env.local                      # Your Firebase credentials (create this!)
```

---

## 🔥 Firestore Collections

Your data is organized into these collections:

### `services`
```typescript
{
  icon: string;        // Emoji (e.g., "🚀")
  title: string;       // Service name
  description: string; // Service description
  features: string[];  // Array of features
  order: number;       // Display order
}
```

### `projects`
```typescript
{
  title: string;       // Project name
  category: string;    // Project category
  description: string; // Project description
  tech: string[];      // Technologies used
  gradient: string;    // CSS gradient class
  order: number;       // Display order
}
```

### `testimonials`
```typescript
{
  name: string;        // Customer name
  role: string;        // Customer role/company
  text: string;        // Testimonial text
  rating: number;      // 1-5 stars
  order: number;       // Display order
}
```

### `stats`
```typescript
{
  value: string;       // Stat value (e.g., "50+")
  label: string;       // Stat label
  order: number;       // Display order
}
```

### `whyChooseUs`
```typescript
{
  title: string;       // Benefit title
  description: string; // Benefit description
  order: number;       // Display order
}
```

---

## 🎨 Features

### ✅ What's Working

- **Dynamic Content**: All content loads from Firebase
- **Real-time Updates**: Changes reflect immediately
- **Loading States**: Smooth loading skeletons
- **Fallback Data**: Shows default content if Firebase is empty
- **CRUD Operations**: Full create, read, update, delete functionality
- **Admin Panel**: Easy-to-use management interface
- **Type Safety**: Full TypeScript support

### 🔄 Data Flow

1. Homepage components use custom hooks (`useServices`, `useProjects`, etc.)
2. Hooks fetch data from Firestore using functions in `lib/firestore.ts`
3. Data is cached and displayed with loading states
4. If no data exists, fallback content is shown
5. Admin panel uses the same functions to manage content

---

## 🛡️ Security Considerations

### Current Setup (Development)
- ⚠️ Admin panel is **NOT protected**
- ⚠️ Anyone can access `/admin` routes
- ⚠️ Firestore security rules allow all writes

### For Production

You should implement one of these solutions:

#### Option 1: Firebase Authentication
```bash
npm install firebase-auth
```
Then add authentication to admin routes.

#### Option 2: NextAuth.js
```bash
npm install next-auth
```
Add authentication middleware to protect `/admin` routes.

#### Option 3: Simple Password Protection
Create a simple password-protected route using Next.js middleware.

#### Option 4: Move Admin to Separate Domain
Host admin panel separately with server-side authentication.

---

## 🔧 Common Tasks

### Add a New Service
1. Go to `/admin/services`
2. Fill in the form (icon, title, description, features)
3. Click "Add Service"

### Update Stats
1. Go to `/admin/stats`
2. Click on a stat card
3. Edit the values
4. Click "Update Stat"

### Change Display Order
- Each item has an "order" field
- Lower numbers appear first (0, 1, 2, ...)
- Edit any item and change its order number

### Backup Your Data
Use Firebase Console → Firestore Database → Export/Import

---

## 🐛 Troubleshooting

### Error: "Firebase configuration missing"
- Make sure `.env.local` exists in the project root
- Check that all `NEXT_PUBLIC_FIREBASE_*` variables are set
- Restart your dev server after adding env variables

### Error: "Permission denied"
- Update Firestore security rules in Firebase Console
- For development, use permissive rules (allow all)

### Data not showing up
- Check Firebase Console → Firestore Database to verify data exists
- Open browser console to check for errors
- Verify environment variables are loaded (`console.log(process.env)`)

### Admin panel not working
- Ensure Firebase is properly configured
- Check browser console for errors
- Verify Firestore rules allow write access

---

## 📚 Learn More

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Data Model](https://firebase.google.com/docs/firestore/data-model)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [React Hooks Guide](https://react.dev/reference/react)

---

## 🎉 You're All Set!

Your website is now fully connected to Firebase! You can:

1. ✅ View your website at `http://localhost:3000`
2. ✅ Manage content at `http://localhost:3000/admin`
3. ✅ Add/edit/delete content dynamically
4. ✅ See changes reflect in real-time

**Next Steps:**
- Customize the design and layout
- Add more collections as needed
- Implement authentication for the admin panel
- Deploy to production (Vercel, Netlify, etc.)

Happy coding! 🚀

