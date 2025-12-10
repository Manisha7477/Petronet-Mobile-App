# API Integration Guide - Petronet Backend

## Your API Configuration

**Base URL**: `http://122.166.153.170:8084`

This is configured in the `.env` file and automatically loaded into the app.

## Testing Your API Connection

### Step 1: Verify API Endpoints

Based on typical backend patterns, your API endpoints likely follow this structure:

```
http://122.166.153.170:8084/api/auth/login
http://122.166.153.170:8084/api/gate-pass
http://122.166.153.170:8084/api/moc
http://122.166.153.170:8084/api/leave
http://122.166.153.170:8084/api/travel
```

### Step 2: Test Authentication

The mobile app expects a login endpoint that returns:

```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "User Name",
    "role": "employee",
    "permissions": ["read", "write"]
  }
}
```

### Step 3: Check CORS Configuration

Since you're accessing from mobile app, ensure your backend has CORS enabled:

```javascript
// Your backend should allow:
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Step 4: API Endpoint Mapping

Update the API endpoints in `src/constants/config.ts` based on your actual backend routes:

```typescript
export const API_ENDPOINTS = {
  // Auth - Verify these match your backend
  LOGIN: '/api/auth/login',              // or '/auth/login'
  LOGOUT: '/api/auth/logout',
  REFRESH_TOKEN: '/api/auth/refresh',
  
  // Gate Pass
  GATE_PASS: '/api/gate-pass',           // Check actual route
  GATE_PASS_INWARD: '/api/gate-pass/inward',
  GATE_PASS_OUTWARD: '/api/gate-pass/outward',
  
  // MOC
  MOC_REQUEST: '/api/moc',               // Check actual route
  
  // Leave
  LEAVE: '/api/leave',                   // Check actual route
  
  // Travel
  TRAVEL_REQUISITION: '/api/travel',     // Check actual route
};
```

## Creating Service Files

For each module, create a service file that talks to your backend:

### Example: Gate Pass Service

```typescript
// src/services/gatePassService.ts
import { apiService } from './apiService';

class GatePassService {
  // List all gate passes
  async getAll(filters?: any) {
    return apiService.get('/api/gate-pass', { params: filters });
  }

  // Get single gate pass
  async getById(id: string) {
    return apiService.get(`/api/gate-pass/${id}`);
  }

  // Create inward gate pass
  async createInward(data: any) {
    return apiService.post('/api/gate-pass/inward', data);
  }

  // Create outward gate pass
  async createOutward(data: any) {
    return apiService.post('/api/gate-pass/outward', data);
  }

  // Upload document
  async uploadDocument(id: string, file: any) {
    const formData = new FormData();
    formData.append('file', {
      uri: file.uri,
      type: file.type || 'image/jpeg',
      name: file.fileName || 'document.jpg',
    } as any);

    return apiService.uploadFile(`/api/gate-pass/${id}/document`, formData);
  }

  // Approve gate pass
  async approve(id: string, remarks?: string) {
    return apiService.post(`/api/gate-pass/${id}/approve`, { remarks });
  }

  // Reject gate pass
  async reject(id: string, reason: string) {
    return apiService.post(`/api/gate-pass/${id}/reject`, { reason });
  }
}

export const gatePassService = new GatePassService();
```

## Testing API from Mobile App

### 1. Test in Browser First

Open: `http://122.166.153.170:8084/api/auth/login` in browser or Postman

```bash
curl -X POST http://122.166.153.170:8084/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'
```

### 2. Test from Mobile App

Add this test function to `App.tsx`:

```typescript
useEffect(() => {
  testAPI();
}, []);

const testAPI = async () => {
  try {
    console.log('Testing API connection...');
    const response = await fetch('http://122.166.153.170:8084/api/health');
    console.log('API Response:', response.status);
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## Common Issues & Solutions

### Issue 1: "Network request failed"

**Solution**: Check if backend is accessible from your device/emulator

```bash
# Test from terminal
curl http://122.166.153.170:8084

# If using Android emulator, try:
http://10.0.2.2:8084

# If using iOS simulator, the IP should work
```

### Issue 2: CORS Errors

**Solution**: Configure backend to allow requests from any origin during development:

```javascript
// Express.js example
app.use(cors({
  origin: '*',
  credentials: true
}));
```

### Issue 3: SSL/HTTPS Issues

Your API is HTTP (not HTTPS). For production, you should:

1. Get SSL certificate
2. Deploy API with HTTPS
3. Update `.env.production`:
   ```
   EXPO_PUBLIC_API_URL=https://your-secure-api.com
   ```

### Issue 4: Android Cleartext Traffic (HTTP)

Since your API uses HTTP, Android may block it. Add to `app.json`:

```json
{
  "expo": {
    "android": {
      "usesCleartextTraffic": true
    }
  }
}
```

## API Response Format

Ensure your backend returns consistent format:

### Success Response
```json
{
  "success": true,
  "data": { /* your data */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
```

## Next Steps

1. ✅ API URL is configured: `http://122.166.153.170:8084`
2. ⬜ Test connection from mobile app
3. ⬜ Verify authentication endpoint works
4. ⬜ Map all API routes to match your backend
5. ⬜ Create service files for each module
6. ⬜ Test each endpoint from mobile app
7. ⬜ Handle errors appropriately
8. ⬜ Add loading states

## Contact Backend Team

Share this with your backend team to ensure compatibility:

**Required from Backend:**
- List of all API endpoints
- Authentication flow details
- Request/response formats
- Error codes
- File upload specifications
- CORS configuration
- Rate limiting details

---

**Your API is configured and ready to test!**
