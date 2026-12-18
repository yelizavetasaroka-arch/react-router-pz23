import { createContext, useContext, useState } from "react";
import { hashCredentials } from "../utils/demoCrypto";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "server_monitor_auth";
const ROLE_STORAGE_KEY = "server_monitor_role";
const EMAIL_STORAGE_KEY = "server_monitor_email";
const CRED_HASH_STORAGE_KEY = "server_monitor_cred_hash";

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem(EMAIL_STORAGE_KEY) || ""
  );
  const [credentialsHash, setCredentialsHash] = useState(
    () => localStorage.getItem(CRED_HASH_STORAGE_KEY) || ""
  );
  const [role, setRole] = useState(
    () => localStorage.getItem(ROLE_STORAGE_KEY) || "user"
  );

  const login = async (email = "", nextRole = "user", password = "") => {
    const normalizedEmail = email.trim().toLowerCase();
    const nextHash = await hashCredentials({
      email: normalizedEmail,
      password,
    });

    localStorage.setItem(AUTH_STORAGE_KEY, "true");
    localStorage.setItem(EMAIL_STORAGE_KEY, normalizedEmail);
    localStorage.setItem(CRED_HASH_STORAGE_KEY, nextHash);
    localStorage.setItem(ROLE_STORAGE_KEY, nextRole);

    setUserEmail(normalizedEmail);
    setCredentialsHash(nextHash);
    setRole(nextRole);
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(EMAIL_STORAGE_KEY);
    localStorage.removeItem(CRED_HASH_STORAGE_KEY);
    localStorage.removeItem(ROLE_STORAGE_KEY);
    setUserEmail("");
    setCredentialsHash("");
    setRole("user");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        userEmail,
        credentialsHash,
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