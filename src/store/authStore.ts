import { create } from "zustand";

const EMAIL_AUTH: string = "teste@email.com";
const PASSWORD_AUTH: string = "123456";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    if (email === EMAIL_AUTH && password === PASSWORD_AUTH) {
      set({
        user: { id: "1", name: "Matheus", email },
        token: "mock-jwt-token",
        isAuthenticated: true,
      });
    } else {
      throw new Error("E-mail ou senha inválidos");
    }
  },

  logout: () => {
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
}));
