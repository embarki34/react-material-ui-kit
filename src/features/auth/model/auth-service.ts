import axiosInstance from "@/core/axios-instance";
import { useAuthStore } from "./store";
import type { User } from "./store";

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

interface AuthResponse {
  token: string;
  refreshToken?: string;
  user: User;
}

class AuthService {
  private static instance: AuthService;

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>("/auth/login", credentials);
    useAuthStore.getState().login(
      response.data.user,
      response.data.token,
      response.data.refreshToken
    );
    return response.data;
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>("/auth/register", credentials);
    useAuthStore.getState().login(
      response.data.user,
      response.data.token,
      response.data.refreshToken
    );
    return response.data;
  }

  async logout(): Promise<void> {
    useAuthStore.getState().logout();
  }

  async getCurrentUser(): Promise<User | null> {
    const token = useAuthStore.getState().token;
    if (!token) return null;

    try {
      const response = await axiosInstance.get<User>("/auth/me");
      return response.data;
    } catch {
      return null;
    }
  }

  async refreshToken(): Promise<string | null> {
    const refreshToken = useAuthStore.getState().refreshToken;
    if (!refreshToken) return null;

    try {
      const response = await axiosInstance.post<{ token: string; user?: User }>(
        "/auth/refresh-token",
        { refreshToken }
      );
      useAuthStore.getState().setToken(response.data.token);
      if (response.data.user) {
        useAuthStore.getState().setUser(response.data.user);
      }
      return response.data.token;
    } catch {
      useAuthStore.getState().logout();
      return null;
    }
  }

  isAuthenticated(): boolean {
    return useAuthStore.getState().isAuthenticated;
  }
}

export const authService = AuthService.getInstance();
export default authService;
