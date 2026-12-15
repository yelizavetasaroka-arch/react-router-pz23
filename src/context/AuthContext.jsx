import { createContext, useContext, useState } from "react";
import { hashValue } from "../utils/demoCrypto";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "server_monitor_auth";
const ROLE_STORAGE_KEY = "server_monitor_role";
const USER_HASH_STORAGE_KEY = "server_monitor_user_hash";
const PASS_HASH_STORAGE_KEY = "server_monitor_pass_hash";

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
  const [userEmail, setUserEmail] = useState("");
  const [emailHash, setEmailHash] = useState(
    () => localStorage.getItem(USER_HASH_STORAGE_KEY) || ""
  );
  const [passwordHash, setPasswordHash] = useState(
    () => localStorage.getItem(PASS_HASH_STORAGE_KEY) || ""
  );
  const [role, setRole] = useState(
    () => localStorage.getItem(ROLE_STORAGE_KEY) || "user"
  );

  const login = async (email = "", nextRole = "user", password = "") => {
    const nextEmailHash = await hashValue(email);
    const nextPasswordHash = await hashValue(password);

    localStorage.setItem(AUTH_STORAGE_KEY, "true");
    localStorage.setItem(USER_HASH_STORAGE_KEY, nextEmailHash);
    localStorage.setItem(PASS_HASH_STORAGE_KEY, nextPasswordHash);
    localStorage.setItem(ROLE_STORAGE_KEY, nextRole);

    setUserEmail(email);
    setEmailHash(nextEmailHash);
    setPasswordHash(nextPasswordHash);
    setRole(nextRole);
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_HASH_STORAGE_KEY);
    localStorage.removeItem(PASS_HASH_STORAGE_KEY);
    localStorage.removeItem(ROLE_STORAGE_KEY);
    setUserEmail("");
    setEmailHash("");
    setPasswordHash("");
    setRole("user");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        userEmail,
        emailHash,
        passwordHash,
        role,
        isAdmin: role === "admin",
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}