# Migration Guide: Next.js Web App to React Native Mobile App

## Overview
This guide explains how to convert the existing Next.js Petronet web application to a React Native mobile app using Expo.

## Architecture Comparison

### Web (Next.js)
```
pages/ (file-based routing)
├── _app.tsx
├── index.tsx
├── signin.tsx
└── [dynamic routes]

components/
├── Dashboard/
├── GatePass/
├── MOC/
└── ...
```

### Mobile (React Native + Expo)
```
src/
├── screens/ (component-based)
├── navigation/ (React Navigation)
├── components/
├── services/
└── ...
```

## Key Migration Steps

### 1. Navigation Migration

**Web (Next.js Router):**
```typescript
import { useRouter } from 'next/router';

const router = useRouter();
router.push('/gate-pass');
```

**Mobile (React Navigation):**
```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();
navigation.navigate('GatePassList');
```

### 2. Styling Migration

**Web (Tailwind CSS):**
```tsx
<div className="flex flex-col p-4 bg-white rounded-lg">
  <h1 className="text-2xl font-bold">Title</h1>
</div>
```

**Mobile (StyleSheet):**
```tsx
import { View, Text, StyleSheet } from 'react-native';

<View style={styles.container}>
  <Text style={styles.title}>Title</Text>
</View>

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
```

### 3. Form Handling

**Both platforms use Formik, but inputs are different:**

**Web:**
```tsx
<input
  type="text"
  className="border rounded px-3 py-2"
/>
```

**Mobile:**
```tsx
import { TextInput } from 'react-native';

<TextInput
  style={styles.input}
  placeholder="Enter text"
/>
```

### 4. File Uploads

**Web:**
```tsx
<input type="file" onChange={handleFileChange} />
```

**Mobile:**
```tsx
import * as ImagePicker from 'expo-image-picker';

const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });
  
  if (!result.canceled) {
    // Handle image
  }
};
```

### 5. Data Fetching

**Both use Axios, pattern is similar:**

```typescript
// Create service file
class GatePassService {
  async getAll() {
    return apiService.get('/gate-pass');
  }
  
  async create(data) {
    return apiService.post('/gate-pass', data);
  }
}
```

**Use with React Query:**
```tsx
import { useQuery } from '@tanstack/react-query';

const { data, isLoading } = useQuery({
  queryKey: ['gatePasses'],
  queryFn: () => gatePassService.getAll(),
});
```

### 6. Storage

**Web (localStorage):**
```typescript
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
```

**Mobile (AsyncStorage + SecureStore):**
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// For non-sensitive data
await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');

// For sensitive data (tokens, etc.)
await SecureStore.setItemAsync('token', tokenValue);
const token = await SecureStore.getItemAsync('token');
```

## Component Migration Examples

### 1. Button Component

**Web:**
```tsx
<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click Me
</button>
```

**Mobile:**
```tsx
<TouchableOpacity 
  style={styles.button}
  onPress={handlePress}
>
  <Text style={styles.buttonText}>Click Me</Text>
</TouchableOpacity>

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
```

### 2. Card Component

**Web:**
```tsx
<div className="bg-white shadow-md rounded-lg p-6">
  <h2 className="text-xl font-semibold mb-2">Title</h2>
  <p className="text-gray-600">Content</p>
</div>
```

**Mobile:**
```tsx
<View style={styles.card}>
  <Text style={styles.cardTitle}>Title</Text>
  <Text style={styles.cardContent}>Content</Text>
</View>

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardContent: {
    fontSize: 14,
    color: '#6B7280',
  },
});
```

### 3. List Component

**Web:**
```tsx
{items.map((item) => (
  <div key={item.id} className="border-b py-4">
    <h3>{item.title}</h3>
    <p>{item.description}</p>
  </div>
))}
```

**Mobile:**
```tsx
import { FlatList } from 'react-native';

<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDesc}>{item.description}</Text>
    </View>
  )}
/>
```

## API Service Migration

Create a centralized API service:

```typescript
// src/services/gatePassService.ts
import { apiService } from './apiService';

export interface GatePass {
  id: string;
  type: 'inward' | 'outward' | 'returnable';
  status: string;
  // ... other fields
}

class GatePassService {
  async getAll(params?: any): Promise<GatePass[]> {
    return apiService.get('/gate-pass', { params });
  }

  async getById(id: string): Promise<GatePass> {
    return apiService.get(`/gate-pass/${id}`);
  }

  async create(data: Partial<GatePass>): Promise<GatePass> {
    return apiService.post('/gate-pass', data);
  }

  async update(id: string, data: Partial<GatePass>): Promise<GatePass> {
    return apiService.put(`/gate-pass/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    return apiService.delete(`/gate-pass/${id}`);
  }

  async uploadDocument(id: string, file: any): Promise<any> {
    const formData = new FormData();
    formData.append('file', {
      uri: file.uri,
      type: file.type,
      name: file.fileName,
    } as any);
    
    return apiService.uploadFile(`/gate-pass/${id}/document`, formData);
  }
}

export const gatePassService = new GatePassService();
```

## State Management

Both web and mobile use Zustand. No changes needed:

```typescript
// src/store/userStore.ts
import { create } from 'zustand';

interface UserStore {
  user: any;
  setUser: (user: any) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
```

## Testing Checklist

- [ ] Authentication flow
- [ ] All navigation paths
- [ ] Form submissions
- [ ] File uploads (images, documents)
- [ ] Camera integration
- [ ] Offline functionality
- [ ] Push notifications
- [ ] Deep linking
- [ ] API error handling
- [ ] Loading states
- [ ] Empty states
- [ ] Permission requests

## Performance Optimization

1. **Use FlatList for long lists** instead of map
2. **Memoize components** with React.memo
3. **Optimize images** - use proper sizes
4. **Lazy load screens** with React.lazy
5. **Use pagination** for large datasets
6. **Cache API responses** with React Query

## Common Pitfalls

1. **Don't use web-specific APIs** (document, window, etc.)
2. **Async storage operations** - always await
3. **Platform differences** - use Platform.OS when needed
4. **Keyboard handling** - use KeyboardAvoidingView
5. **Safe areas** - use SafeAreaView for iOS

## Deployment Steps

### 1. Configure EAS
```bash
eas login
eas build:configure
```

### 2. Update App Configuration
- Update `app.json` with correct bundle identifiers
- Add required permissions
- Configure assets (icon, splash screen)

### 3. Build
```bash
# Android
eas build --platform android --profile production

# iOS
eas build --platform ios --profile production
```

### 4. Submit
```bash
# Android
eas submit --platform android

# iOS
eas submit --platform ios
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Documentation](https://reactnative.dev/)
- [EAS Build & Submit](https://docs.expo.dev/build/introduction/)

## Support

For questions or issues during migration, refer to:
- Expo Discord community
- Stack Overflow (react-native tag)
- GitHub Issues
