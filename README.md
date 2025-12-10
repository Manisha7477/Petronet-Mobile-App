# Petronet Mobile App - React Native Expo

This is the mobile application version of the Petronet web application, built with React Native and Expo.

## 📱 Features

- **Gate Pass Management** (Inward, Outward, Returnable)
- **MOC (Management of Change) System**
- **Leave Management**
- **Travel & Expense Management**
- **HR Employee Updates**
- **User Management**
- **Notifications**
- **Profile Management**

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone or copy the repository**

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=https://your-api-url.com/api
```

4. **Start the development server**
```bash
npm start
```

5. **Run on device/emulator**
```bash
# For Android
npm run android

# For iOS (macOS only)
npm run ios

# For web
npm run web
```

## 📦 Project Structure

```
petronet-mobile-app/
├── App.tsx                 # Main app entry point
├── app.json               # Expo configuration
├── eas.json               # EAS Build configuration
├── package.json
├── tsconfig.json
├── babel.config.js
├── assets/                # Images, fonts, etc.
│   ├── icon.png
│   ├── splash.png
│   ├── adaptive-icon.png
│   └── logo.png
└── src/
    ├── components/        # Reusable components
    │   ├── common/        # Common UI components
    │   ├── forms/         # Form components
    │   └── Navigation/    # Navigation components
    ├── screens/          # Screen components
    │   ├── Auth/         # Authentication screens
    │   ├── Dashboard/    # Dashboard screen
    │   ├── GatePass/     # Gate Pass screens
    │   ├── MOC/          # MOC screens
    │   ├── Leave/        # Leave screens
    │   ├── Travel/       # Travel & Expense screens
    │   ├── Profile/      # Profile screens
    │   ├── Notifications/
    │   └── Settings/
    ├── navigation/       # Navigation configuration
    │   ├── AppNavigator.tsx
    │   ├── AuthNavigator.tsx
    │   ├── MainNavigator.tsx
    │   └── [feature]Navigator.tsx
    ├── services/         # API services
    │   ├── apiService.ts
    │   ├── authService.ts
    │   ├── gatePassService.ts
    │   ├── mocService.ts
    │   ├── leaveService.ts
    │   └── travelService.ts
    ├── contexts/         # React contexts
    │   └── AuthContext.tsx
    ├── store/            # State management (Zustand)
    │   ├── userStore.ts
    │   └── appStore.ts
    ├── hooks/            # Custom hooks
    │   ├── useAuth.ts
    │   └── useApi.ts
    ├── utils/            # Utility functions
    │   ├── validation.ts
    │   ├── formatting.ts
    │   └── helpers.ts
    ├── constants/        # Constants and configuration
    │   └── config.ts
    └── types/            # TypeScript type definitions
        └── index.ts
```

## 🔧 Key Migration Points from Web to Mobile

### 1. **Navigation**
- **Web**: Next.js file-based routing
- **Mobile**: React Navigation (Stack, Tab, Drawer)

### 2. **Styling**
- **Web**: Tailwind CSS + CSS modules
- **Mobile**: React Native StyleSheet API

### 3. **Forms**
- **Web**: HTML forms with Formik
- **Mobile**: React Native inputs with Formik (same library)

### 4. **API Calls**
- **Web**: axios with Next.js API routes
- **Mobile**: axios with direct API endpoints (same patterns)

### 5. **State Management**
- **Web**: Zustand
- **Mobile**: Zustand (same library)

### 6. **File Uploads**
- **Web**: HTML file input
- **Mobile**: expo-image-picker, expo-document-picker

### 7. **Camera Access**
- **Mobile Only**: expo-camera for photo capture

### 8. **Storage**
- **Web**: Browser localStorage/cookies
- **Mobile**: AsyncStorage + SecureStore

## 🏗️ Building for Production

### Android (Play Store)

1. **Configure EAS**
```bash
eas login
eas build:configure
```

2. **Update app.json**
- Set proper `package` name
- Update `versionCode`
- Add permissions

3. **Create service account key**
- Go to Google Play Console
- Create service account
- Download JSON key
- Save as `service-account-key.json`

4. **Build AAB (App Bundle)**
```bash
eas build --platform android --profile production
```

5. **Submit to Play Store**
```bash
eas submit --platform android --profile production
```

### iOS (App Store)

1. **Set up Apple Developer Account**
- Enroll in Apple Developer Program
- Create App ID
- Create certificates

2. **Update app.json**
- Set proper `bundleIdentifier`
- Update `buildNumber`

3. **Build IPA**
```bash
eas build --platform ios --profile production
```

4. **Submit to App Store**
```bash
eas submit --platform ios --profile production
```

## 📱 Platform-Specific Configurations

### Android Permissions (AndroidManifest.xml)
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
```

### iOS Permissions (Info.plist)
```xml
<key>NSCameraUsageDescription</key>
<string>This app uses the camera for documentation</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs access to your photo library</string>
<key>NSLocationWhenInUseUsageDescription</key>
<string>This app uses location for tracking</string>
```

## 🔐 Security Best Practices

1. **API Keys**: Use environment variables, never commit keys
2. **Tokens**: Store in SecureStore, not AsyncStorage
3. **HTTPS**: Always use HTTPS for API calls
4. **Certificate Pinning**: Implement for production
5. **Code Obfuscation**: Enable in EAS build

## 🧪 Testing

```bash
# Run linter
npm run lint

# Run type check
npx tsc --noEmit
```

## 📊 Analytics & Monitoring

Consider integrating:
- Firebase Analytics
- Sentry for error tracking
- Firebase Crashlytics

## 🔄 API Integration

Update the API base URL in `.env`:
```env
EXPO_PUBLIC_API_URL=https://your-production-api.com/api
```

Ensure all API endpoints match your backend:
- `/auth/login`
- `/auth/refresh`
- `/gate-pass/*`
- `/moc/*`
- `/leave/*`
- `/travel/*`
- etc.

## 🎨 Customization

### Colors
Edit `src/constants/config.ts`:
```typescript
export const COLORS = {
  primary: '#1E40AF',  // Your brand color
  secondary: '#64748B',
  // ... more colors
};
```

### Logo
Replace these files:
- `assets/icon.png` (1024x1024)
- `assets/splash.png` (1242x2436)
- `assets/adaptive-icon.png` (1024x1024)
- `assets/logo.png` (512x512)

## 📝 Important Notes

1. **API Compatibility**: Ensure your backend API supports the same endpoints
2. **Authentication**: JWT tokens must be compatible with mobile flow
3. **File Uploads**: Use multipart/form-data for file uploads
4. **Push Notifications**: Set up Firebase Cloud Messaging (FCM)
5. **Deep Linking**: Configure for email/notification links

## 🐛 Common Issues & Solutions

### Issue: Metro bundler fails to start
```bash
npx expo start --clear
```

### Issue: Native module not found
```bash
npx expo prebuild --clean
```

### Issue: Build fails on EAS
- Check expo SDK version compatibility
- Verify all dependencies are compatible
- Check EAS build logs

## 📞 Support

For issues or questions:
- Check Expo documentation: https://docs.expo.dev/
- React Navigation docs: https://reactnavigation.org/
- Create an issue in the repository

## 📄 License

[Your License Here]

---

## 🚢 Deployment Checklist

### Before Play Store Submission:

- [ ] Update `package` name in app.json
- [ ] Set proper `versionCode` and `version`
- [ ] Add proper app icon and splash screen
- [ ] Configure signing keys
- [ ] Test on multiple Android devices
- [ ] Create Play Store listing (description, screenshots)
- [ ] Set up service account for automated submissions
- [ ] Configure in-app updates
- [ ] Set up crash reporting
- [ ] Test deep linking
- [ ] Verify all permissions are necessary
- [ ] Create privacy policy URL
- [ ] Test payment integration (if applicable)

### After Deployment:

- [ ] Monitor crash reports
- [ ] Check user reviews
- [ ] Monitor API performance
- [ ] Set up analytics dashboard
- [ ] Plan for regular updates
- [ ] Set up CI/CD for automated builds

---

**Built with ❤️ using React Native and Expo**
