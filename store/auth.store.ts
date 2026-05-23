import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Business } from "@/types";

const mockUser: User = {
  id: "u1",
  name: "Saiful Talukdar",
  email: "saiful@afropos.com",
  role: "admin",
  businessId: "b1",
};

const mockBusiness: Business = {
  id: "b1",
  name: "AfroPOS Restaurant",
  address: "123 Lagos Street, Victoria Island, Lagos",
  phone: "+234 801 234 5678",
  email: "info@afropos.com",
  taxRate: 0.075,
  currency: "NGN",
  currencySymbol: "₦",
};

interface AuthState {
  user: User | null;
  business: Business | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: mockUser,
      business: mockBusiness,
      isAuthenticated: true,

      login: async (_email, _password) => {
        await new Promise((r) => setTimeout(r, 800));
        set({ user: mockUser, business: mockBusiness, isAuthenticated: true });
      },

      logout: () => set({ user: null, business: null, isAuthenticated: false }),
    }),
    { name: "afropos-auth" }
  )
);
