import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { userEmail, credentialsHash, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Личный кабинет</h1>
        <p className="page-subtitle">Текущая сессия пользователя.</p>
      </div>

      <div className="login-card">
        <p><strong>Почта:</strong> {userEmail || "—"}</p>
        <p><strong>Роль:</strong> {role}</p>
        <p style={{ wordBreak: "break-all" }}>
          <strong>Хэш (email + пароль):</strong> {credentialsHash || "—"}
        </p>

        <button
          type="button"
          className="btn"
          style={{ marginTop: "12px" }}
          onClick={handleLogout}
        >
          Выйти
        </button>
      </div>
    </div>
  );
}