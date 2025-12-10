# Assets Directory

This directory contains all the app assets including icons, splash screens, and images.

## Required Assets

### 1. App Icon (`icon.png`)
- **Size**: 1024x1024px
- **Format**: PNG
- **Background**: Can have transparency
- **Purpose**: Main app icon for both iOS and Android

### 2. Adaptive Icon (`adaptive-icon.png`)
- **Size**: 1024x1024px
- **Format**: PNG
- **Background**: Should have transparency
- **Purpose**: Android adaptive icon (foreground layer)
- **Safe Zone**: Keep important content within center 768x768px

### 3. Splash Screen (`splash.png`)
- **Size**: 1242x2436px (iPhone 13 Pro Max)
- **Format**: PNG
- **Purpose**: Loading screen shown when app starts
- **Background**: Set in `app.json` → `splash.backgroundColor`

### 4. Logo (`logo.png`)
- **Size**: 512x512px
- **Format**: PNG
- **Purpose**: Used in login screen and other areas

### 5. Notification Icon (`notification-icon.png`)
- **Size**: 96x96px (Android)
- **Format**: PNG
- **Colors**: White icon on transparent background
- **Purpose**: Android notification icon

### 6. Favicon (`favicon.png`)
- **Size**: 48x48px
- **Format**: PNG or ICO
- **Purpose**: Web version favicon

## Creating Assets

### Option 1: Design Tools
- Adobe Illustrator
- Figma
- Sketch
- Adobe XD

### Option 2: Online Generators
- https://www.appicon.co/
- https://hotpot.ai/icon-generator
- https://icon.kitchen/

### Option 3: Asset Studio (Android)
- https://romannurik.github.io/AndroidAssetStudio/

## Asset Specifications by Platform

### iOS
```
icon.png (1024x1024)
├── App Store
└── All iOS devices
```

### Android
```
adaptive-icon.png (1024x1024)
├── Foreground layer
└── Background layer (set via backgroundColor)

icon.png (1024x1024)
└── Legacy devices
```

## Best Practices

1. **Use Vector Graphics**: Start with SVG/vector formats for scalability
2. **No Text**: Avoid text in icons (use images instead)
3. **Simple Design**: Icons should be recognizable at small sizes
4. **Contrast**: Ensure good contrast for visibility
5. **Transparency**: Use alpha channel wisely
6. **Test Sizes**: Preview at various sizes before finalizing

## Export Settings

### For Icon
- Format: PNG-24
- Compression: Lossless
- Size: 1024x1024px
- No transparency (iOS requirement)

### For Adaptive Icon
- Format: PNG-24
- Compression: Lossless
- Size: 1024x1024px
- With transparency

### For Splash
- Format: PNG-24
- Size: 1242x2436px
- Consider safe areas (notches, home indicators)

## Updating Assets

After updating assets:

1. Clear cache:
```bash
npx expo start --clear
```

2. Rebuild if necessary:
```bash
eas build --platform all --profile production
```

## Current Assets Status

- [ ] icon.png - **REQUIRED**
- [ ] adaptive-icon.png - **REQUIRED**
- [ ] splash.png - **REQUIRED**
- [ ] logo.png - **REQUIRED**
- [ ] notification-icon.png - Optional
- [ ] favicon.png - Optional

## Notes

- Replace placeholder assets with your actual brand assets
- Ensure assets meet platform guidelines
- Test on multiple devices before release
- Keep source files (PSD/AI/Figma) for future updates

---

For more information on asset requirements:
- [Expo Asset Documentation](https://docs.expo.dev/guides/assets/)
- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Android Material Design](https://material.io/design)
