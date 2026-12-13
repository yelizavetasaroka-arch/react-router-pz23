import { useAuth } from "../context/AuthContext";
import AddServerForm from "../components/AddServerForm";
import ServerManagementList from "../components/ServerManagementList";

export default function DashboardPage() {
  const { userEmail, role, isAdmin, logout } = useAuth();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Панель управления</h1>
        <p className="page-subtitle">
          Защищённый маршрут <code>/dashboard</code> · пользователь:{" "}
          <strong>{userEmail}</strong> · роль: <strong>{role}</strong>
        </p>
      </div>

      {isAdmin ? (
        <AddServerForm />
      ) : (
        <div className="notice">
          Режим просмотра и добавления замеров (роль <strong>user</strong>).
          Создание, изменение и удаление узлов доступны для роли{" "}
          <strong>admin</strong>.
        </div>
      )}

      <ServerManagementList canManage={isAdmin} />

      <div className="card">
        <button type="button" className="btn btn-secondary" onClick={logout}>
          Выйти из сеанса
        </button>
      </div>
    </div>
  );
}