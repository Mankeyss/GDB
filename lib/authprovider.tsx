"use client";
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

interface AuthContextInterface {
  auth: boolean | null;
}

const AuthContext = createContext<AuthContextInterface>({ auth: null });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get("/api/auth", {
          withCredentials: true,
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
          },
        });

        if (response.status === 200) {
          setAuth(true);
        } else {
          setAuth(false);
        }
      } catch {
        setAuth(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ auth }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
