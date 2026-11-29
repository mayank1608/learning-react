import apiClient from "../api/apiClient";
import type {
  LoginRequest,
  LoginResponse,
  User
} from "../types/auth.types";

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      "/auth/login",
      data
    );

    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<User>("/auth/me");

    return response.data;
  },

  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  }
};