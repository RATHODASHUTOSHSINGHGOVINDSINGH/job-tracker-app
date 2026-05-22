import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    // Return a dummy user object if token exists to keep user logged in on refresh
    return token ? { token } : null;
  });
  const login = async (formData) => {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Login failed");

    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data; // Return data so the component can redirect or show success
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  const signup = async (formData) => {
  const res = await fetch("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message);

  localStorage.setItem("token", data.token);
  setUser(data.user);
  return data
};

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     setUser({ token });
  //   }
  // }, []);

  return (
    <AuthContext value={{ user, login, logout,signup }}>
      {children}
    </AuthContext>
  );
};

export const useAuth = () => useContext(AuthContext);