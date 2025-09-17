import { useEffect, useMemo, useState } from "react";
import {
  login as apiLogin,
  register as apiRegister,
  getMe,
} from "@/services/api";
import { AuthContext, type User, type AuthContextType } from "./auth-context";

export const AuthProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) {
      setLoading(false);
      return;
    }
    setToken(t);
    getMe()
      .then((u) => setUser(u))
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      token,
      loading,
      login: async (email: string, password: string) => {
        const res = await apiLogin({ email, password });
        localStorage.setItem("token", res.token);
        setToken(res.token);
        setUser(res.user);
      },
      register: async (
        name: string,
        email: string,
        password: string,
        password_confirmation: string
      ) => {
        const res = await apiRegister({
          name,
          email,
          password,
          password_confirmation,
        });
        localStorage.setItem("token", res.token);
        setToken(res.token);
        setUser(res.user);
      },
      logout: () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      },
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
