import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FIELD_MAX_LENGTHS,
  capInputLength,
  validateSingleField,
} from "../utils/validation";

const fieldErrorStyle = {
  color: "var(--danger-text)",
  fontSize: "12px",
  marginTop: "5px",
  fontWeight: 500,
};

const invalidInputStyle = {
  borderColor: "#dc2626",
  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.12)",
};

export default function LoginPage() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("123456");
  const [selectedRole, setSelectedRole] = useState("admin");
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleEmailChange = (raw) => {
    const capped = capInputLength("email", raw);
    setEmail(capped);
    setError("");
    setFieldErrors((prev) => ({
      ...prev,
      email: validateSingleField("email", capped),
    }));
  };

  const handlePasswordChange = (raw) => {
    const capped = capInputLength("password", raw);
    setPassword(capped);
    setError("");
    setFieldErrors((prev) => ({
      ...prev,
      password: validateSingleField("password", capped),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const emailErr = validateSingleField("email", email);
    const passErr = validateSingleField("password", password);
    setFieldErrors({ email: emailErr, password: passErr });

    if (emailErr) {
      setError(emailErr);
      return;
    }
    if (passErr) {
      setError(passErr);
      return;
    }

    if (selectedRole !== "admin" && selectedRole !== "user") {
      setError("Выберите корректную роль пользователя.");
      return;
    }

    login(email.trim(), selectedRole);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Вход в панель управления</h1>
        <p className="page-subtitle">
          Аутентификация открывает доступ к защищённым маршрутам приложения.
        </p>
      </div>

      <div className="login-card">
        {location.state?.from?.pathname && (
          <div className="notice">
            Для доступа к <strong>{location.state.from.pathname}</strong>{" "}
            необходимо выполнить вход.
          </div>
        )}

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
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              type="email"
              maxLength={FIELD_MAX_LENGTHS.email}
              value={email}
              style={fieldErrors.email ? invalidInputStyle : undefined}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={() =>
                setFieldErrors((prev) => ({
                  ...prev,
                  email: validateSingleField("email", email),
                }))
              }
            />
            {fieldErrors.email && (
              <div style={fieldErrorStyle}>{fieldErrors.email}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              maxLength={FIELD_MAX_LENGTHS.password}
              value={password}
              style={fieldErrors.password ? invalidInputStyle : undefined}
              onChange={(e) => handlePasswordChange(e.target.value)}
              onBlur={() =>
                setFieldErrors((prev) => ({
                  ...prev,
                  password: validateSingleField("password", password),
                }))
              }
            />
            {fieldErrors.password && (
              <div style={fieldErrorStyle}>{fieldErrors.password}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="role">Роль в системе</label>
            <select
              id="role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                fontSize: "14px",
                background: "var(--surface)",
              }}
            >
              <option value="admin">Администратор (admin)</option>
              <option value="user">Оператор / пользователь (user)</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
}