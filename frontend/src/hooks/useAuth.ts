import { useState, useEffect } from "react";
import { User } from "../types";
import { apiService } from "../services/api";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      apiService
        .getUser()
        .then((data) => {
          setUser(data.user);
        })
        .catch(() => {
          localStorage.removeItem("token");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const data = await apiService.login(email, password);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const register = async (
    email: string,
    password: string,
    role: "user" | "manager"
  ) => {
    const data = await apiService.register(email, password, role);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
};
