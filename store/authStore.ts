import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AuthState {
  isAuthenticated: boolean;
  login: (matricula: string, password: string) => boolean;
  logout: () => void;
}

const MOCK_MATRICULA = "123456";
const MOCK_PASSWORD = "cecyte2024";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (matricula: string, password: string) => {
        if (matricula === MOCK_MATRICULA && password === MOCK_PASSWORD) {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: "cecyte-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ isAuthenticated: state.isAuthenticated }),
    },
  ),
);
