# ⚡ QUICK FIX - "Cannot find module 'ajv'" Error

## 🔥 Fast Solution (Windows PowerShell)

Copy and paste this entire command:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json; npm cache clean --force; npm install --legacy-peer-deps; npm start
```

Press Enter and wait 2-3 minutes. Done!

---

## 📋 Step by Step (If above doesn't work)

### Step 1: Clean Everything
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
```

### Step 2: Clear Cache
```powershell
npm cache clean --force
```

### Step 3: Install Fresh
```powershell
npm install --legacy-peer-deps
```

### Step 4: Start
```powershell
npm start
```

---

## ✅ What This Does

1. Deletes old installation
2. Clears npm cache
3. Reinstalls with compatibility mode
4. Starts the app

---

## 🎯 Expected Result

After running the fix, you should see:

```
Starting Metro Bundler
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go
```

Then you can scan the QR code with Expo Go app!

---

## 🔍 Alternative: Use Yarn

If npm still gives issues:

```powershell
# Install Yarn
npm install -g yarn

# Clean up
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Install with Yarn
yarn install

# Start
yarn start
```

---

## 💡 Why This Happens

This is a common dependency conflict in Expo projects. The fix ensures all packages install with compatibility mode enabled.

---

## ⚠️ Still Not Working?

Check your Node.js version:
```powershell
node --version
```

Should be: **v18.0.0 or higher**

If not, download from: https://nodejs.org/

Then try the quick fix again.

---

## 🎉 After It Works

You'll see:
1. QR code in terminal ✅
2. "Metro Bundler" running ✅
3. Expo Dev Tools in browser ✅

Scan the QR code with **Expo Go** app and you're done!
