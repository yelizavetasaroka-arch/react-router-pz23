import { createContext, useContext, useEffect, useState } from "react";
import { decryptCredentials, encryptCredentials } from "../utils/demoCrypto";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "server_monitor_auth";
const ROLE_STORAGE_KEY = "server_monitor_role";
const USER_STORAGE_KEY = "server_monitor_user";

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === "true"
  );
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [role, setRole] = useState(
    () => localStorage.getItem(ROLE_STORAGE_KEY) || "user"
  );

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (localStorage.getItem(AUTH_STORAGE_KEY) !== "true") return;
      const encryptedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (!encryptedUser) return;

      try {
        const decrypted = await decryptCredentials(encryptedUser);
        if (!active) return;
        if (decrypted?.email) setUserEmail(decrypted.email);
        if (decrypted?.password) setUserPassword(decrypted.password);
      } catch {
        if (!active) return;
        localStorage.removeItem(AUTH_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem(ROLE_STORAGE_KEY);
        setUserEmail("");
        setUserPassword("");
        setRole("user");
        setIsAuth(false);
      }
    }

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email = "", nextRole = "user", password = "") => {
    const encryptedCredentials = await encryptCredentials({ email, password });

    localStorage.setItem(AUTH_STORAGE_KEY, "true");
    localStorage.setItem(USER_STORAGE_KEY, encryptedCredentials);
    localStorage.setItem(ROLE_STORAGE_KEY, nextRole);

    setUserEmail(email);
    setUserPassword(password);
    setRole(nextRole);
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(ROLE_STORAGE_KEY);
    setUserEmail("");
    setUserPassword("");
    setRole("user");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        userEmail,
        userPassword,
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