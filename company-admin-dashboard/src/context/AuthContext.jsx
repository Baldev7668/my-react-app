
import { createContext, useContext, useState } from "react";

// Authentication ke liye global context
const AuthContext = createContext(null);

// Provider poori application ko authentication state dega
export function AuthProvider({ children }) {
  // Refresh ke baad bhi token localStorage se mil jayega
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Login user ki details bhi localStorage se read hongi
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Login hone par token aur user save karo
  const login = (newToken, userData) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));

    setToken(newToken);
    setUser(userData);
  };

  // Logout hone par authentication data clear karo
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  // Token available hai toh user authenticated hai
  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Components is hook se authentication data access karenge
export function useAuth() {
  return useContext(AuthContext);
}
