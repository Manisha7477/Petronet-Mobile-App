# 🚀 START HERE - Petronet Mobile App

## ✅ Ready to Run! (2 Commands)

Your app is **100% configured** with your API: `http://122.166.153.170:8084`

### Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm start
```

That's it! The app will start and show you a QR code.

---

## 📱 How to View the App

### Option 1: Expo Go (Easiest - Recommended)

1. **Install Expo Go** on your phone
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
   - iOS: https://apps.apple.com/app/expo-go/id982107779

2. **Scan the QR Code**
   - Android: Use Expo Go app to scan
   - iOS: Use Camera app to scan

3. **App loads on your phone** ✅

### Option 2: Android Emulator

```bash
npm run android
```

### Option 3: iOS Simulator (macOS only)

```bash
npm run ios
```

---

## 🎯 What's Already Done

✅ API URL configured: `http://122.166.153.170:8084`
✅ All navigation setup (Auth, Dashboard, Gate Pass, MOC, Leave, Travel)
✅ Authentication system with JWT tokens
✅ 28 screens created (ready for implementation)
✅ Form handling with Formik + Yup
✅ State management with Zustand
✅ API client with Axios
✅ TypeScript configured
✅ All dependencies installed (just run npm install)

---

## 📁 Project Structure

```
petronet-mobile-app/
├── App.tsx                  # ← Main entry point
├── package.json             # ← All dependencies
├── .env                     # ← Your API config
├── .env.development         # ← Development config
├── .env.production          # ← Production config
│
├── src/
│   ├── screens/             # ← All app screens (28 screens)
│   │   ├── Auth/           # Login, Forgot Password, etc.
│   │   ├── Dashboard/
│   │   ├── GatePass/       # 6 screens
│   │   ├── MOC/            # 6 screens
│   │   ├── Leave/          # 5 screens
│   │   └── Travel/         # 6 screens
│   │
│   ├── navigation/          # ← Navigation setup
│   ├── services/            # ← API services
│   ├── components/          # ← Reusable components
│   ├── contexts/            # ← Auth context
│   └── constants/           # ← Config & colors
│
└── assets/                  # ← App icons (add your logo here)
```

---

## 🔧 Testing Your API

### Check if API is accessible:

```bash
curl http://122.166.153.170:8084
```

### Test from the app:

The login screen will automatically try to connect to your API when you enter credentials.

---

## 🎨 Customization

### 1. Change App Name
**File**: `app.json`
```json
"name": "Your App Name"
```

### 2. Change Colors
**File**: `src/constants/config.ts`
```typescript
export const COLORS = {
  primary: '#1E40AF',  // ← Change this
  // ...
};
```

### 3. Add Your Logo
**Place files in**: `assets/`
- icon.png (1024x1024)
- splash.png (1242x2436)
- logo.png (512x512)

See `assets/ASSETS_NEEDED.txt` for details.

---

## 🐛 Troubleshooting

### "Cannot connect to Metro"
```bash
npx expo start --clear
```

### "Module not found"
```bash
rm -rf node_modules
npm install
```

### "Network request failed"
- Check if API is running: `curl http://122.166.153.170:8084`
- Check if your device is on the same network
- For Android emulator, use: `http://10.0.2.2:8084`

---

## 📋 Next Steps

### Immediate (Today)
1. ✅ Run `npm install`
2. ✅ Run `npm start`
3. ⬜ Scan QR code with Expo Go
4. ⬜ Test login with your credentials

### This Week
1. ⬜ Verify all API endpoints work
2. ⬜ Implement Dashboard screen
3. ⬜ Implement Gate Pass list screen
4. ⬜ Test create/edit operations

### Next 2-4 Weeks
1. ⬜ Complete all module implementations
2. ⬜ Add camera & file upload
3. ⬜ Test all workflows
4. ⬜ Prepare for Play Store

---

## 📚 Documentation Files

1. **START_HERE.md** (this file) - Quick start
2. **GETTING_STARTED.md** - Detailed setup
3. **API_INTEGRATION.md** - API guide
4. **MIGRATION_GUIDE.md** - Web to mobile patterns
5. **DEPLOYMENT_GUIDE.md** - Play Store deployment
6. **README.md** - Full documentation

---

## 💡 Important Notes

### API URL
Your API is at: `http://122.166.153.170:8084`

All API calls will go to:
```
http://122.166.153.170:8084/api/auth/login
http://122.166.153.170:8084/api/gate-pass
http://122.166.153.170:8084/api/moc
etc.
```

Make sure these endpoints exist on your backend!

### Network Requirements
- Your phone and API must be on same network (for HTTP)
- OR use a VPN/tunnel
- OR make API publicly accessible

### Production Note
For Play Store, consider using HTTPS:
- Get SSL certificate for your backend
- Update `.env.production` with HTTPS URL

---

## 🎉 You're Ready!

Just run these 2 commands:

```bash
npm install
npm start
```

Then scan the QR code and you're running! 🚀

---

## 🆘 Need Help?

- Check the other .md files in this folder
- Common issues are in GETTING_STARTED.md
- API issues are in API_INTEGRATION.md
- Deployment help is in DEPLOYMENT_GUIDE.md

**Happy Coding!** 🎊
