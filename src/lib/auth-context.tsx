"use client";

import React, { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  company_name?: string;
  phone?: string;
  email_verified: boolean;
  role: "user" | "admin" | string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  refetchUser: () => Promise<void>;
  setUserImmediate: (user: AuthUser | null) => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoading: true,
  refetchUser: async () => {},
  setUserImmediate: () => {},
});

async function fetchMe(): Promise<AuthUser | null> {
  const res = await fetch("/api/auth/me?soft=1", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) return null;
  return ((await res.json()) as AuthUser | null) ?? null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { data, isLoading, refetch } = useQuery<AuthUser | null>({
    queryKey: ["auth-me"],
    queryFn: fetchMe,
    retry: false,
    staleTime: 60_000,
  });

  const setUserImmediate = (u: AuthUser | null) => {
    queryClient.setQueryData(["auth-me"], u);
  };

  return (
    <AuthContext.Provider
      value={{
        user: data ?? null,
        isLoading,
        refetchUser: async () => {
          await refetch();
        },
        setUserImmediate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
