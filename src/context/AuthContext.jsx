import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  googleLoginRequest,
  loginRequest,
  logoutRequest,
  refreshRequest,
  registerRequest,
} from "../api/authApi";
import { setAccessToken, setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // On first load, silently try to trade the httpOnly refresh cookie (if any)
  // for a fresh access token, so the user stays logged in across page reloads
  // without their credentials ever touching localStorage.
  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      try {
        const data = await refreshRequest();
        if (cancelled) return;
        setAccessToken(data.accessToken);
        setUser(data.user);
      } catch (_) {
        setAccessToken(null);
        setUser(null);
      } finally {
        if (!cancelled) setInitializing(false);
      }
    };

    bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
    });
  }, []);

  const login = useCallback(async ({ email, password, as }) => {
    const data = await loginRequest({ email, password, as });
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data.user;
  }, []);

  const loginWithGoogle = useCallback(async ({ credential, as }) => {
    const data = await googleLoginRequest({ credential, as });
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await registerRequest(payload);
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      initializing,
      login,
      loginWithGoogle,
      register,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user, initializing, login, loginWithGoogle, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
