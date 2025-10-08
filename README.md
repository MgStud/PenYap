# PenYap - Chat, Share, Connect

PenYap is a modern social platform combining Discord-like chat servers, social media posts, file sharing, voice messages, and more. Built with React, TypeScript, Vite, and Firebase.

## 🚀 Features

- **Discord-like Chat**: Servers, channels, real-time messaging
- **Social Media**: Posts, stories, reels, videos
- **File Sharing**: Images, videos, documents, voice messages
- **User System**: Username + password authentication
- **Cross-Platform**: Works on PC and mobile browsers
- **Real-time**: Firebase Firestore for live updates
- **Secure**: Comprehensive security rules for data and storage

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Firebase (Firestore, Authentication, Storage, Hosting)
- **Styling**: CSS Variables with dark/light theme support
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

Before setting up PenYap, make sure you have:

- Node.js 18+ installed
- npm or yarn package manager
- A Google Cloud/Firebase account
- Git installed

## 🔧 Setup Instructions

### 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project called "penyap" (or your preferred name)
3. Enable the following services:

#### Authentication
- Go to **Build → Authentication → Sign-in method**
- Enable **Email/Password** provider

#### Firestore Database
- Go to **Build → Firestore Database**
- Click **Create database**
- Start in **production mode** (we have security rules)
- Choose your preferred region

#### Storage
- Go to **Build → Storage**
- Click **Get started**
- Start in **production mode**
- Choose the same region as Firestore

#### Hosting
- Go to **Build → Hosting**
- Click **Get started**
- Complete the setup (don't worry about uploading files yet)

### 2. Get Firebase Config

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click **Add app** → **Web** (</> icon)
4. Register your app with name "PenYap"
5. Copy the `firebaseConfig` object values

### 3. Clone and Install

```bash
# Clone the repository
git clone https://github.com/MgStud/PenYap.git
cd PenYap

# Install dependencies
npm install
```

### 4. Environment Configuration

1. Copy the environment template:
```bash
cp .env.example .env
```

2. Edit `.env` and fill in your Firebase config:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456789abc
```

### 5. Firebase CLI Setup

1. Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Set your project ID in `.firebaserc`:
```json
{
  "projects": {
    "default": "your_actual_project_id"
  }
}
```

4. Deploy security rules and indexes:
```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### 6. GitHub Actions Setup (For Auto-Deploy)

1. Go to your GitHub repository settings
2. Navigate to **Secrets and variables → Actions**

#### Repository Variables (not secrets)
Add these **Variables**:
- `FIREBASE_PROJECT_ID`: Your Firebase project ID
- `VITE_FIREBASE_API_KEY`: Your Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN`: Your auth domain
- `VITE_FIREBASE_PROJECT_ID`: Your project ID (same as above)
- `VITE_FIREBASE_STORAGE_BUCKET`: Your storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID`: Your sender ID
- `VITE_FIREBASE_APP_ID`: Your app ID

#### Repository Secrets
Add these **Secrets**:

1. **FIREBASE_SERVICE_ACCOUNT_KEY**:
   - Go to Firebase Console → Project Settings → Service Accounts
   - Click "Generate new private key" 
   - Download the JSON file
   - Copy the entire JSON content and paste as secret value

2. **FIREBASE_TOKEN** (optional, alternative auth method):
   ```bash
   firebase login:ci
   # Copy the token and add as secret
   ```

### 7. Local Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 8. Firebase Emulators (Optional)

For local development with Firebase emulators:

```bash
# Install and start emulators
firebase emulators:start
```

This starts:
- Auth Emulator: `localhost:9099`
- Firestore Emulator: `localhost:8080`
- Storage Emulator: `localhost:9199`
- Emulator UI: `localhost:4000`

## 🏗️ Build and Deploy

### Local Build
```bash
npm run build
```

### Manual Deploy to Firebase
```bash
npm run build
firebase deploy
```

### Automatic Deploy
Push to the `main` branch to trigger automatic deployment via GitHub Actions.

## 📁 Project Structure

```
PenYap/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/            # Page components (Login, Home, Chat)
│   ├── lib/              # Firebase config and utilities
│   │   ├── firebase.ts   # Firebase initialization
│   │   ├── auth.ts       # Authentication helpers
│   │   └── storage.ts    # File upload helpers
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── .github/workflows/     # GitHub Actions
├── firebase.json         # Firebase configuration
├── firestore.rules       # Database security rules
├── storage.rules         # Storage security rules
└── firestore.indexes.json # Database indexes
```

## 🎮 Usage

### Creating an Account
1. Navigate to the app URL
2. Click "Sign Up" on the login page
3. Enter a unique username and password
4. Optionally provide an email (or use auto-generated one)

### Chat Features
1. Click "Chat" from the home page
2. Join existing servers or create new ones
3. Create text/voice channels
4. Send messages, files, and media

### Social Features (Coming Soon)
- Create posts and stories
- Share photos and videos
- Join groups and communities
- Voice messages and calls

## 🔒 Security

The app includes comprehensive security rules:

- **Authentication**: Username-based login with email mapping
- **Firestore Rules**: User data protection, server permissions
- **Storage Rules**: File type validation, size limits, ownership checks
- **Client-side**: Input validation and error handling

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Config Errors**: Ensure all environment variables are set correctly
2. **Build Failures**: Check Node.js version (18+ required)
3. **Deploy Issues**: Verify GitHub secrets and Firebase project permissions
4. **Auth Issues**: Ensure email/password provider is enabled in Firebase
5. **Rules Errors**: Deploy latest Firestore rules after changes

### Development Mode

- Firebase emulators connect automatically in dev mode
- Check console for connection errors
- Use Firebase Emulator UI for debugging data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test locally
4. Commit and push: `git commit -m "Add feature" && git push`
5. Create a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Links

- [Firebase Console](https://console.firebase.google.com)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

---

**PenYap** - Your new favorite social platform! 🎉
