# Troubleshooting Guide

## Error: Cannot find module 'ajv/dist/compile/codegen'

This is a known dependency compatibility issue. Here are the fixes:

### Solution 1: Clean Install (Recommended)

```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Solution 2: Install Missing Dependencies

```bash
npm install ajv@^8.12.0 --save-dev
npm install
```

### Solution 3: Use Legacy Peer Deps (Already configured)

The `.npmrc` file already has this, but if needed:

```bash
npm install --legacy-peer-deps
```

### Solution 4: Update Expo

```bash
npx expo install --fix
```

### Solution 5: Fresh Start

```bash
# Remove everything
rm -rf node_modules package-lock.json

# Install with legacy peer deps
npm install --legacy-peer-deps

# Start the app
npm start
```

---

## For Windows Users (PowerShell)

```powershell
# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules, package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install --legacy-peer-deps

# Start
npm start
```

---

## Quick Fix Command (Copy & Paste)

### For Mac/Linux:
```bash
rm -rf node_modules package-lock.json && npm cache clean --force && npm install --legacy-peer-deps && npm start
```

### For Windows (PowerShell):
```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json; npm cache clean --force; npm install --legacy-peer-deps; npm start
```

---

## If Still Not Working

Try updating Node.js:
- Required: Node.js 18 or higher
- Check version: `node --version`
- Download from: https://nodejs.org/

---

## Alternative: Use Yarn Instead of NPM

```bash
# Install Yarn
npm install -g yarn

# Remove npm files
rm -rf node_modules package-lock.json

# Install with Yarn
yarn install

# Start
yarn start
```

---

## Expected Result After Fix

```bash
npm start

> petronet-mobile-app@1.0.0 start
> expo start

Starting Metro Bundler
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

Then you can scan the QR code!
