import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");

  const refreshUser = useCallback(async () => {
    setLoading(true);
    setSessionError("");
    try {
      const { data } = await authApi.currentUser();
      setUser(data.data?.user ?? null);
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
      } else {
        setSessionError(error.response?.data?.message || "Could not restore your session.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const value = useMemo(() => ({
    user,
    loading,
    sessionError,
    signIn: (nextUser) => {
      setUser(nextUser);
      setSessionError("");
    },
    signOut: () => setUser(null),
    refreshUser,
  }), [user, loading, sessionError, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}