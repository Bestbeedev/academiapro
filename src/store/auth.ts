import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { University, UniversityAdmin, Student } from "@/types/database";

interface AuthState {
  // University admin
  university: University | null;
  admin: UniversityAdmin | null;
  // Student
  student: Student | null;
  // SaaS admin
  saasRole: "owner" | "admin" | "support" | "finance" | null;
  // Actions
  setUniversity: (u: University | null) => void;
  setAdmin: (a: UniversityAdmin | null) => void;
  setStudent: (s: Student | null) => void;
  setSaasRole: (r: AuthState["saasRole"]) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      university: null,
      admin: null,
      student: null,
      saasRole: null,
      setUniversity: (university) => set({ university }),
      setAdmin: (admin) => set({ admin }),
      setStudent: (student) => set({ student }),
      setSaasRole: (saasRole) => set({ saasRole }),
      clearAuth: () =>
        set({ university: null, admin: null, student: null, saasRole: null }),
    }),
    { name: "academia-auth" }
  )
);
