// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as SecureStore from 'expo-secure-store';
// import { jwtDecode } from 'jwt-decode';
// import { authService } from '@/services/authService';

// interface User {
//   userId: number;
//   username: string;
//   emailAddress: string;
//   firstName: string;
//   lastName: string;
//   grade: string;
//   supervisorId: number;
//   supervisorName: string;
//   roleName: string;
//   stationId: number;
//   stationName: string;
//   menuSubMenuDetails: any[];
// }

// interface AuthContextType {
//   user: User | null;
//   token: string | null;
//   refreshToken: string | null;
//   isLoading: boolean;
//   isAuthenticated: boolean;
//   signIn: (username: string, password: string) => Promise<void>;
//   signOut: () => Promise<void>;
//   refreshAccessToken: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// const TOKEN_KEY = 'auth_token';
// const REFRESH_TOKEN_KEY = 'refresh_token';
// const USER_KEY = 'user_data';

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [refreshTokenState, setRefreshTokenState] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     loadStoredAuth();
//   }, []);

//   const loadStoredAuth = async () => {
//     try {
//       const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
//       const storedRefreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
//       const storedUser = await AsyncStorage.getItem(USER_KEY);

//       if (storedToken && storedUser) {
//         // Check if token is expired
//         try {
//           const decoded: any = jwtDecode(storedToken);
//           const currentTime = Date.now() / 1000;

//           if (decoded.exp > currentTime) {
//             setToken(storedToken);
//             setRefreshTokenState(storedRefreshToken);
//             setUser(JSON.parse(storedUser));
//           } else {
//             // Token expired, try to refresh
//             await refreshAccessToken();
//           }
//         } catch (decodeError) {
//           // If token can't be decoded, just use it anyway
//           setToken(storedToken);
//           setRefreshTokenState(storedRefreshToken);
//           setUser(JSON.parse(storedUser));
//         }
//       }
//     } catch (error) {
//       console.error('Error loading stored auth:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const signIn = async (username: string, password: string) => {
//     try {
//       setIsLoading(true);
//       const response = await authService.login(username, password);
      
//       console.log('✅ Login successful!');
//       console.log('User:', response.firstName, response.lastName);
//       console.log('Role:', response.roleName);
//       console.log('Station:', response.stationName);
      
//       // Extract tokens
//       const accessToken = response.accessToken;
//       const refreshToken = response.refreshToken;
      
//       // Create user object
//       const userData: User = {
//         userId: response.userId,
//         username: response.username,
//         emailAddress: response.emailAddress,
//         firstName: response.firstName,
//         lastName: response.lastName,
//         grade: response.grade,
//         supervisorId: response.supervisorId,
//         supervisorName: response.supervisorName,
//         roleName: response.roleName,
//         stationId: response.stationId,
//         stationName: response.stationName,
//         menuSubMenuDetails: response.menuSubMenuDetails,
//       };
      
//       // Store tokens and user data
//       await SecureStore.setItemAsync(TOKEN_KEY, accessToken);
//       await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
//       await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
      
//       setToken(accessToken);
//       setRefreshTokenState(refreshToken);
//       setUser(userData);
//     } catch (error) {
//       console.error('Sign in error:', error);
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const signOut = async () => {
//     try {
//       setIsLoading(true);
//       await SecureStore.deleteItemAsync(TOKEN_KEY);
//       await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
//       await AsyncStorage.removeItem(USER_KEY);
//       setToken(null);
//       setRefreshTokenState(null);
//       setUser(null);
//     } catch (error) {
//       console.error('Sign out error:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const refreshAccessToken = async () => {
//     try {
//       const response = await authService.refreshToken();
//       await SecureStore.setItemAsync(TOKEN_KEY, response.accessToken);
//       await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, response.refreshToken);
//       setToken(response.accessToken);
//       setRefreshTokenState(response.refreshToken);
//     } catch (error) {
//       console.error('Refresh token error:', error);
//       await signOut();
//     }
//   };

//   const value = {
//     user,
//     token,
//     refreshToken: refreshTokenState,
//     isLoading,
//     isAuthenticated: !!token && !!user,
//     signIn,
//     signOut,
//     refreshAccessToken,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from 'jwt-decode';
import { authService } from '@/services/authService';

interface SubMenu {
  subMenuId: number;
  subMenuName: string;
  subMenuUrl: string;
  subMenuIcon: string;
}

interface Menu {
  menuId: number;
  menuName: string;
  menuUrl: string;
  menuIcon: string;
  subMenus: SubMenu[];
}

interface User {
  userId: number;
  username: string;
  emailAddress: string;
  firstName: string;
  lastName: string;
  grade: string;
  supervisorId: number;
  supervisorName: string;
  roleName: string;
  stationId: number;
  stationName: string;
  menuSubMenuDetails: Menu[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  refreshTokenValue: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_KEY = 'user_data';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [refreshTokenState, setRefreshTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
      const storedRefreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
      const storedUser = await AsyncStorage.getItem(USER_KEY);

      if (storedToken && storedUser) {
        try {
          const decoded: any = jwtDecode(storedToken);
          const currentTime = Date.now() / 1000;

          if (decoded.exp > currentTime) {
            setToken(storedToken);
            setRefreshTokenState(storedRefreshToken);
            setUser(JSON.parse(storedUser));
          } else {
            await refreshToken();
          }
        } catch (decodeError) {
          setToken(storedToken);
          setRefreshTokenState(storedRefreshToken);
          setUser(JSON.parse(storedUser));
        }
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (username: string, password: string) => {
    try {
      setIsLoading(true);
      const response = await authService.login(username, password);
      
      console.log('✅ Login successful!');
      console.log('User:', response.firstName, response.lastName);
      console.log('Role:', response.roleName);
      console.log('Station:', response.stationName);
      console.log('Menus:', response.menuSubMenuDetails?.length || 0);
      
      const accessToken = response.accessToken;
      const refreshToken = response.refreshToken;
      
      const userData: User = {
        userId: response.userId,
        username: response.username,
        emailAddress: response.emailAddress,
        firstName: response.firstName,
        lastName: response.lastName,
        grade: response.grade,
        supervisorId: response.supervisorId,
        supervisorName: response.supervisorName,
        roleName: response.roleName,
        stationId: response.stationId,
        stationName: response.stationName,
        menuSubMenuDetails: response.menuSubMenuDetails || [],
      };
      
      await SecureStore.setItemAsync(TOKEN_KEY, accessToken);
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
      
      setToken(accessToken);
      setRefreshTokenState(refreshToken);
      setUser(userData);
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setIsLoading(true);
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
      await AsyncStorage.removeItem(USER_KEY);
      setToken(null);
      setRefreshTokenState(null);
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshToken = async () => {
    try {
      const response = await authService.refreshToken();
      await SecureStore.setItemAsync(TOKEN_KEY, response.accessToken);
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, response.refreshToken);
      setToken(response.accessToken);
      setRefreshTokenState(response.refreshToken);
    } catch (error) {
      console.error('Refresh token error:', error);
      await signOut();
    }
  };

  const value = {
    user,
    token,
    refreshTokenValue: refreshTokenState,
    isLoading,
    isAuthenticated: !!token && !!user,
    signIn,
    signOut,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}