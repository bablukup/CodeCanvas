"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { account } from "@/lib/appwrite";
import { User } from "@/lib/types";
import { ID } from "appwrite";

interface AppwriteContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AppwriteContext = createContext<AppwriteContextType | undefined>(
  undefined
);

export function AppwriteProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const currentUser = await account.get();
      setUser(currentUser as User);
    } catch (error: any) {
      // User not logged in (401 is expected)
      console.log("No active session");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    try {
      await account.createEmailPasswordSession(email, password);
      const currentUser = await account.get();
      setUser(currentUser as User);
    } catch (error: any) {
      console.error("Login error:", error);
      throw new Error(error.message || "Login failed");
    }
  }

  async function signup(email: string, password: string, name: string) {
    try {
      // Create account
      await account.create(ID.unique(), email, password, name);

      // Auto-login after signup
      await login(email, password);
    } catch (error: any) {
      console.error("Signup error:", error);
      throw new Error(error.message || "Signup failed");
    }
  }

  async function logout() {
    try {
      await account.deleteSession("current");
      setUser(null);
    } catch (error: any) {
      console.error("Logout error:", error);
      throw new Error(error.message || "Logout failed");
    }
  }

  return (
    <AppwriteContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AppwriteContext.Provider>
  );
}

// Custom hook to use the context
export function useAppwrite() {
  const context = useContext(AppwriteContext);
  if (context === undefined) {
    throw new Error("useAppwrite must be used within AppwriteProvider");
  }
  return context;
}
