import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [developer, setDeveloper] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  const fetchMe = async () => {
    try {
      const res = await api.get("/users/me");
      setDeveloper(res.data.data);
    } catch (error) {
      setDeveloper(null);
      setToken(null);
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
  }, [token]);

  const register = async (formData) => {
    const res = await api.post("/users/register", formData);
    const receivedToken = res.data.data.token;
    localStorage.setItem("token", receivedToken);
    setToken(receivedToken);
    setDeveloper(res.data.data.developer);
    return res.data;
  };

  const login = async (formData) => {
    const res = await api.post("/users/login", formData);
    const receivedToken = res.data.data.token;
    localStorage.setItem("token", receivedToken);
    setToken(receivedToken);
    setDeveloper(res.data.data.developer);
    return res.data;
  };

  const logout = async () => {
    try {
      await api.post("/users/logout");
    } catch (error) {
      // ignore logout request errors
    } finally {
      localStorage.removeItem("token");
      setToken(null);
      setDeveloper(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        developer,
        token,
        loading,
        register,
        login,
        logout,
        fetchMe,
        isAuthenticated: !!developer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
