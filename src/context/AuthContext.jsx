import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "server_monitor_auth";
const ROLE_STORAGE_KEY = "server_monitor_role";
const USER_STORAGE_KEY = "server_monitor_user";

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem(USER_STORAGE_KEY) || "admin@example.com"
  );
  const [role, setRole] = useState(
    () => localStorage.getItem(ROLE_STORAGE_KEY) || "admin"
  );

  const login = (email = "admin@example.com", nextRole = "admin") => {
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
    localStorage.setItem(USER_STORAGE_KEY, email);
    localStorage.setItem(ROLE_STORAGE_KEY, nextRole);
    setUserEmail(email);
    setRole(nextRole);
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(ROLE_STORAGE_KEY);
    setRole("user");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuth, userEmail, role, isAdmin: role === "admin", login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}