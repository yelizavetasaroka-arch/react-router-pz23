import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { registerUser, verifyUserCredentials } from "../data/usersStore";
import {
  FIELD_MAX_LENGTHS,
  capInputLength,
  validateSingleField,
} from "../utils/validation";

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const { login } = useAuth();
  const { t } = usePreferences();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const emailErr = validateSingleField("email", email);
    const passErr = validateSingleField("password", password);
    if (emailErr || passErr) {
      setError(emailErr || passErr);
      return;
    }

    if (mode === "register") {
      const created = await registerUser({ email, password });
      if (!created.ok) {
        setError(created.error);
        return;
      }
      setMode("login");
      setPassword("");
      setInfo(t.userSavedInfo);
      return;
    }

    const check = await verifyUserCredentials({ email, password });
    if (!check.ok) {
      setError(t.invalidCredentials);
      return;
    }

    await login(check.email, check.role, password);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          {mode === "login" ? t.loginTitle : t.register}
        </h1>
      </div>

      <div className="login-card">
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <button
            type="button"
            className={`btn ${mode === "login" ? "btn-primary" : ""}`}
            onClick={() => {
              setMode("login");
              setError("");
              setInfo("");
            }}
          >
            {t.loginTitle}
          </button>
          <button
            type="button"
            className={`btn ${mode === "register" ? "btn-primary" : ""}`}
            onClick={() => {
              setMode("register");
              setError("");
              setInfo("");
            }}
          >
            {t.register}
          </button>
        </div>

        {info && <div className="notice">{info}</div>}
        {error && (
          <div
            className="notice"
            style={{ background: "var(--danger-bg)", color: "var(--danger-text)" }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">{t.emailLabel}</label>
            <input
              id="email"
              type="email"
              maxLength={FIELD_MAX_LENGTHS.email}
              value={email}
              onChange={(e) => setEmail(capInputLength("email", e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="password">{t.passwordLabel}</label>
            <input
              id="password"
              type="password"
              maxLength={FIELD_MAX_LENGTHS.password}
              value={password}
              onChange={(e) =>
                setPassword(capInputLength("password", e.target.value))
              }
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            {mode === "login" ? t.submitLogin : t.submitRegister}
          </button>
        </form>
      </div>
    </div>
  );
}