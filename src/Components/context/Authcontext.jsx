import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (formData) => {
    const fakeUser = {
      email: formData.email,
      token: "frontend-mock-token"
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
  };

  const signup = async (formData) => {
    const fakeUser = {
      email: formData.email,
      token: "frontend-mock-token"
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext value={{ user, login, signup, logout }}>
      {children}
    </AuthContext>
  );
};

export const useAuth = () => useContext(AuthContext);