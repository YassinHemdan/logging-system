import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const getMe = async () => {
    try {
      const res = await api.get("/users/me");
      setUser(res.data.data.developer);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, getMe }}>
      {children}
    </AuthContext.Provider>
  );
};
