"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, restore session from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("furniro_user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (_) {}
    setLoading(false);
  }, []);

  /** Register a new user via Backend API. Returns { ok, error } */
  async function signup({ name, email, password }) {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (data.ok) {
        const sessionUser = data.user;
        localStorage.setItem("furniro_user", JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { ok: true };
      } else {
        return { ok: false, error: data.error };
      }
    } catch (err) {
      return { ok: false, error: "Something went wrong on the server." };
    }
  }

  /** Log in an existing user via Backend API. Returns { ok, error } */
  async function login({ email, password }) {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.ok) {
        const sessionUser = data.user;
        localStorage.setItem("furniro_user", JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { ok: true };
      } else {
        return { ok: false, error: data.error };
      }
    } catch (err) {
      return { ok: false, error: "Authentication failed. Try again." };
    }
  }

  function logout() {
    localStorage.removeItem("furniro_user");
    setUser(null);
  }

  const isAdmin = user?.email?.toLowerCase().includes("admin");

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
