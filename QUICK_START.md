# Quick Start Guide

## Get Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment

Create a `.env` file:

```bash
EXPO_PUBLIC_API_URL=https://your-api-url.com/api
```

### 3. Start Development Server

```bash
npm start
```

This opens the Expo Dev Tools in your browser.

### 4. Run on Device

#### Option A: Expo Go App (Easiest)
1. Install "Expo Go" app on your phone (iOS/Android)
2. Scan the QR code shown in terminal
3. App loads on your device

#### Option B: Emulator
```bash
# Android
npm run android

# iOS (macOS only)
npm run ios
```

## Project Structure Overview

```
petronet-mobile-app/
├── App.tsx                    # Main entry point
├── app.json                   # Expo configuration
├── package.json               # Dependencies
└── src/
    ├── screens/              # All app screens
    │   ├── Auth/            # Login, Forgot Password
    │   ├── Dashboard/       # Main dashboard
    │   ├── GatePass/        # Gate Pass features
    │   ├── MOC/             # MOC management
    │   ├── Leave/           # Leave management
    │   └── Travel/          # Travel & Expense
    ├── navigation/           # Navigation configuration
    ├── services/            # API services
    ├── components/          # Reusable components
    ├── contexts/            # React contexts (Auth)
    ├── constants/           # App constants & config
    └── utils/               # Utility functions
```

## Key Files to Customize

### 1. API Configuration
**File**: `src/constants/config.ts`

```typescript
export const API_BASE_URL = 'https://your-api.com/api';
```

### 2. App Branding
**File**: `app.json`

```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug"
  }
}
```

### 3. Colors & Theme
**File**: `src/constants/config.ts`

```typescript
export const COLORS = {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
  // ... more colors
};
```

## Development Tips

### Hot Reload
- Save files to see changes instantly
- Shake device to open developer menu
- Press `r` in terminal to reload

### Debug Menu
- **iOS**: Shake device or press `Cmd+D`
- **Android**: Shake device or press `Cmd+M`

Options:
- Reload
- Debug JS Remotely
- Toggle Element Inspector
- Toggle Performance Monitor

### Common Commands

```bash
# Start dev server
npm start

# Start with cache cleared
npx expo start --clear

# Run on specific platform
npm run android
npm run ios

# Check for updates
npm outdated

# Update dependencies
npm update
```

## Next Steps

1. **Customize Screens**: Edit files in `src/screens/`
2. **Add Features**: Create new components and services
3. **Connect API**: Update service files in `src/services/`
4. **Test on Device**: Use Expo Go or build standalone app
5. **Deploy**: Follow `DEPLOYMENT_GUIDE.md`

## Troubleshooting

### Port Already in Use
```bash
npx expo start --port 8081
```

### Cache Issues
```bash
npx expo start --clear
```

### Module Not Found
```bash
rm -rf node_modules
npm install
```

### Build Errors
```bash
npx expo prebuild --clean
```

## Useful Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)

## Need Help?

- Check `README.md` for detailed information
- Check `MIGRATION_GUIDE.md` for web-to-mobile conversions
- Check `DEPLOYMENT_GUIDE.md` for deployment steps
- Visit [Expo Forums](https://forums.expo.dev/)

---

**Happy Coding! 🚀**
