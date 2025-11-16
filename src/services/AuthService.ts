import { AxiosError } from "axios";
import api from "./api";

export default class AuthService {
  static async login(email: string, password: string) {
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token } = response.data;
      localStorage.setItem("token", token);
      return token;
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Credenciais inválidas");
    }
  }

  static async register(name: string, email: string, password: string) {
    try {
      await api.post("/auth/register", { name, email, password });
    } catch (error: AxiosError | unknown) {
      const msg = (error as AxiosError)?.response?.data as string;
      console.error(msg);
      throw new Error(msg || "Erro ao registrar usuário");
    }
  }

  static getToken() {
    return localStorage.getItem("token");
  }

  static logout() {
    localStorage.removeItem("token");
  }
}
