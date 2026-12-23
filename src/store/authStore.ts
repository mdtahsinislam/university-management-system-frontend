// "use client";

// import { create } from "zustand";
// import { persist } from "zustand/middleware";
// import type { User, UserRole } from "@/types";
// import Cookies from "js-cookie";

// interface AuthState {
//   user: User | null;
//   accessToken: string | null;
//   isHydrated: boolean;
//   setAuth: (user: User, accessToken: string) => void;
//   logout: () => void;
//   setHydrated: () => void;
//   hasRole: (...roles: UserRole[]) => boolean;
// }

// export const useAuthStore = create<AuthState>()(
//   persist(
//     (set, get) => ({
//       user: null,
//       accessToken: null,
//       isHydrated: false,

//       setAuth: (user, accessToken) => {
//         Cookies.set("accessToken", accessToken, { expires: 7 });
//         set({ user, accessToken });
//       },

//       logout: () => {
//         Cookies.remove("accessToken");
//         set({ user: null, accessToken: null });
//       },

//       setHydrated: () => set({ isHydrated: true }),

//       hasRole: (...roles) => {
//         const { user } = get();
//         if (!user) return false;
//         return roles.includes(user.role);
//       },
//     }),
//     {
//       name: "ums-auth",
//       partialize: (state) => ({
//         user: state.user,
//         accessToken: state.accessToken,
//       }),
//       onRehydrateStorage: () => (state) => {
//         state?.setHydrated();
//       },
//     }
//   )
// );

//D:\university-management-system-frontend\src\store\authStore.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserRole } from "@/types";
import Cookies from "js-cookie";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isHydrated: boolean;
  setAuth: (user: User, accessToken: string) => void;
  updateUser: (partial: Partial<User>) => void;
  logout: () => void;
  setHydrated: () => void;
  hasRole: (...roles: UserRole[]) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isHydrated: false,

      setAuth: (user, accessToken) => {
        Cookies.set("accessToken", accessToken, { expires: 7 });
        set({ user, accessToken });
      },

      updateUser: (partial) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...partial } });
      },

      logout: () => {
        Cookies.remove("accessToken");
        set({ user: null, accessToken: null });
      },

      setHydrated: () => set({ isHydrated: true }),

      hasRole: (...roles) => {
        const { user } = get();
        if (!user) return false;
        return roles.includes(user.role);
      },
    }),
    {
      name: "ums-auth",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);