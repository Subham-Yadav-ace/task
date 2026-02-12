import api from "./api";
import { setToken, removeToken } from "../utils/tokenManager";

export const authService = {
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    if (response.data.success && response.data.data.token) {
      setToken(response.data.data.token);
    }
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data.success && response.data.data.token) {
      setToken(response.data.data.token);
    }
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  logout: () => {
    removeToken();
  },
};
