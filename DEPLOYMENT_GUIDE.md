# Deployment Guide - Play Store & App Store

## Prerequisites

1. **Expo Account**
   - Sign up at https://expo.dev
   - Install EAS CLI: `npm install -g eas-cli`
   - Login: `eas login`

2. **Google Play Console Account**
   - $25 one-time registration fee
   - https://play.google.com/console

3. **Apple Developer Account** (for iOS)
   - $99/year subscription
   - https://developer.apple.com

## Step 1: Prepare Your App

### Update App Configuration

1. **Edit `app.json`**:
```json
{
  "expo": {
    "name": "Petronet App",
    "slug": "petronet-app",
    "version": "1.0.0",
    "android": {
      "package": "com.yourcompany.petronet",
      "versionCode": 1
    },
    "ios": {
      "bundleIdentifier": "com.yourcompany.petronet",
      "buildNumber": "1.0.0"
    }
  }
}
```

2. **Create App Icons**
   - Icon: 1024x1024px (PNG, no transparency)
   - Adaptive Icon (Android): 1024x1024px
   - Splash Screen: 1242x2436px

3. **Set Environment Variables**
   - Create `.env.production`:
```
EXPO_PUBLIC_API_URL=https://your-production-api.com/api
```

## Step 2: Android Deployment

### 2.1 Configure EAS Build

```bash
eas build:configure
```

Select "Android" when prompted.

### 2.2 Create Google Play Service Account

1. Go to Google Play Console
2. Navigate to: Setup → API access
3. Create a new service account
4. Download JSON key file
5. Save as `service-account-key.json` in project root
6. Grant permissions: "Release Manager" role

### 2.3 Update eas.json

```json
{
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./service-account-key.json",
        "track": "internal"
      }
    }
  }
}
```

### 2.4 Build AAB (Android App Bundle)

```bash
eas build --platform android --profile production
```

This will:
- Build your app in the cloud
- Generate a signed AAB file
- Provide a download link

### 2.5 Create Play Store Listing

1. Go to Google Play Console
2. Create new app
3. Fill out:
   - App name
   - Short description (80 characters)
   - Full description (4000 characters)
   - Screenshots (at least 2)
   - Feature graphic (1024x500)
   - App icon
   - Privacy policy URL
   - Category

### 2.6 Submit for Review

```bash
eas submit --platform android --profile production
```

Or manually:
1. Upload AAB to Play Console
2. Complete questionnaire
3. Submit for review

### 2.7 Release Tracks

- **Internal Testing**: Up to 100 testers, immediate distribution
- **Closed Testing**: Limited testers, 2-3 days review
- **Open Testing**: Public beta
- **Production**: Public release

## Step 3: iOS Deployment (macOS required)

### 3.1 Apple Developer Setup

1. Enroll in Apple Developer Program
2. Accept agreements in App Store Connect
3. Create App ID:
   - Identifier: com.yourcompany.petronet
   - Name: Petronet App

### 3.2 Create App in App Store Connect

1. Go to https://appstoreconnect.apple.com
2. My Apps → + → New App
3. Fill out:
   - Platform: iOS
   - Name: Petronet App
   - Primary Language
   - Bundle ID: com.yourcompany.petronet
   - SKU: PETRONET001

### 3.3 Update eas.json for iOS

```json
{
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCDEF1234"
      }
    }
  }
}
```

### 3.4 Build IPA

```bash
eas build --platform ios --profile production
```

### 3.5 Submit to App Store

```bash
eas submit --platform ios --profile production
```

Or use Transporter app to upload IPA.

### 3.6 Complete App Store Listing

1. App Information:
   - Name
   - Subtitle
   - Privacy Policy URL
   - Category
   - Content Rights

2. Pricing and Availability:
   - Price: Free or Paid
   - Countries

3. App Preview and Screenshots:
   - 6.5" Display (iPhone 14 Pro Max): 1290x2796
   - 5.5" Display (iPhone 8 Plus): 1242x2208
   - At least 3 screenshots per size

4. App Review Information:
   - Contact information
   - Demo account (if login required)
   - Notes for reviewer

5. Version Information:
   - What's new in this version
   - Keywords

### 3.7 Submit for Review

1. Set build for review
2. Submit for App Review
3. Wait 1-3 days for approval

## Step 4: Automated CI/CD

### Using GitHub Actions

Create `.github/workflows/build-and-deploy.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build-android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm ci
        
      - name: Setup Expo
        uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
          
      - name: Build Android
        run: eas build --platform android --non-interactive --profile production
        
      - name: Submit to Play Store
        run: eas submit --platform android --non-interactive --profile production

  build-ios:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm ci
        
      - name: Setup Expo
        uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
          
      - name: Build iOS
        run: eas build --platform ios --non-interactive --profile production
        
      - name: Submit to App Store
        run: eas submit --platform ios --non-interactive --profile production
```

## Step 5: Post-Deployment

### Monitoring

1. **Crash Reporting**
   - Set up Sentry: https://sentry.io
   - Or use Firebase Crashlytics

2. **Analytics**
   - Firebase Analytics
   - Google Analytics for Firebase
   - Custom analytics events

3. **Performance Monitoring**
   - Firebase Performance
   - New Relic Mobile

### App Updates

#### Over-The-Air (OTA) Updates

For JavaScript-only changes:

```bash
eas update --branch production --message "Bug fixes"
```

Users get updates automatically without app store review.

#### Full Binary Updates

For native code changes or major updates:

1. Increment version numbers:
   - Android: `versionCode` in app.json
   - iOS: `buildNumber` in app.json
   - Both: `version` field

2. Rebuild and resubmit:
```bash
eas build --platform all --profile production
eas submit --platform all --profile production
```

### Version Management

**Semantic Versioning**: MAJOR.MINOR.PATCH

- **MAJOR**: Breaking changes
- **MINOR**: New features, backward compatible
- **PATCH**: Bug fixes

Example progression:
- 1.0.0 → Initial release
- 1.0.1 → Bug fix
- 1.1.0 → New feature
- 2.0.0 → Major redesign

## Step 6: Release Checklist

### Pre-Release

- [ ] All features tested on physical devices
- [ ] API integration tested with production environment
- [ ] Push notifications tested
- [ ] Deep links tested
- [ ] Offline functionality tested
- [ ] Performance tested (no memory leaks)
- [ ] Privacy policy created and linked
- [ ] Terms of service created
- [ ] App store descriptions written
- [ ] Screenshots prepared (all required sizes)
- [ ] App icons created (all sizes)
- [ ] Marketing materials ready

### Android-Specific

- [ ] Package name unique and correct
- [ ] Version code incremented
- [ ] Signed with production keystore
- [ ] ProGuard/R8 configured (if using)
- [ ] App size optimized (<100MB recommended)
- [ ] Permissions justified in description
- [ ] Content rating questionnaire completed
- [ ] Target API level meets requirements (currently API 33+)

### iOS-Specific

- [ ] Bundle identifier unique and correct
- [ ] Build number incremented
- [ ] Signed with production certificate
- [ ] App size optimized (<100MB recommended)
- [ ] Privacy manifest created
- [ ] Export compliance information provided
- [ ] Age rating accurate
- [ ] Demo account credentials provided (if login required)

### Post-Release

- [ ] Monitor crash reports
- [ ] Monitor user reviews
- [ ] Respond to user feedback
- [ ] Track download metrics
- [ ] Monitor API performance
- [ ] Plan next update
- [ ] Update documentation

## Troubleshooting

### Common Issues

**Build Fails**
```bash
# Clear cache and rebuild
eas build --platform android --clear-cache
```

**Submit Fails**
- Check service account permissions
- Verify package name/bundle ID
- Ensure version numbers incremented

**App Rejected**
- Read rejection reason carefully
- Fix issues
- Resubmit with explanation

### Getting Help

- Expo Forums: https://forums.expo.dev
- Expo Discord: https://chat.expo.dev
- Stack Overflow: Tag with `expo`, `react-native`
- EAS Build docs: https://docs.expo.dev/build/introduction/

## Costs

### One-Time
- Google Play Console: $25
- App Store Assets creation: Variable

### Annual
- Apple Developer Program: $99/year

### Per-Build (EAS)
- Free tier: Limited builds/month
- Production tier: Unlimited builds, $29+/month

## Timeline

### Android
- Build time: 10-30 minutes
- Review time: Few hours to 2 days
- Total: 1-3 days

### iOS
- Build time: 15-45 minutes
- Review time: 1-3 days
- Total: 2-4 days

### Updates
- OTA updates: Minutes
- Binary updates: Same as initial release

---

**Good luck with your deployment! 🚀**
