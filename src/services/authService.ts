import { apiService } from './apiService';

interface LoginResponse {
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
  accessToken: string;
  accessTokenExpTime: string;
  refreshToken: string;
  refreshTokenExpTime: string;
  menuSubMenuDetails: any[];
  statusCode: string;
  statusMessage: string;
}

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async login(username: string, password: string): Promise<LoginResponse> {
    return apiService.post<LoginResponse>('/User/login', { username, password });
  }

  async logout(): Promise<void> {
    return apiService.post('/User/logout');
  }

  async refreshToken(): Promise<RefreshTokenResponse> {
    return apiService.post<RefreshTokenResponse>('/User/refresh');
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    return apiService.post('/User/forgot-password', { email });
  }

  async resetPassword(token: string, password: string): Promise<{ message: string }> {
    return apiService.post('/User/reset-password', { token, password });
  }

  async changePassword(
    oldPassword: string,
    newPassword: string
  ): Promise<{ message: string }> {
    return apiService.post('/User/change-password', { oldPassword, newPassword });
  }

  async getUserProfile(): Promise<any> {
    return apiService.get('/User/profile');
  }

  async updateProfile(data: any): Promise<any> {
    return apiService.put('/User/profile', data);
  }
}

export const authService = new AuthService();