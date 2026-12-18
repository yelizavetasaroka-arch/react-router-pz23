import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { useWatchlist } from "../context/WatchlistContext";
import AddServerForm from "../components/AddServerForm";
import ServerManagementList from "../components/ServerManagementList";

export default function DashboardPage() {
  const { userEmail, role, isAdmin, logout } = useAuth();
  const { t } = usePreferences();
  const { watchlist, dispatch } = useWatchlist();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t.dashboard}</h1>
        <p className="page-subtitle">
          Защищённый маршрут <code>/dashboard</code> · пользователь:{" "}
          <strong>{userEmail}</strong> · роль: <strong>{role}</strong>
        </p>
      </div>

      <section className="card" style={{ marginBottom: 20 }}>
        <div className="card-top" style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>{t.watchlist}</h2>
            <span className="auth-status">{watchlist.length}</span>
          </div>
          {watchlist.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => dispatch({ type: "CLEAR" })}
            >
              Очистить
            </button>
          )}
        </div>

        {watchlist.length === 0 ? (
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {t.emptyWatchlist}{" "}
            <Link to="/catalog">Перейти в каталог</Link>
          </p>
        ) : (
          <div className="watchlist-grid">
            {watchlist.map((item) => (
              <div key={item.id} className="watchlist-item">
                <div className="watchlist-meta">
                  <span className="watchlist-region">
                    <span className="watchlist-dot" />
                    {item.region}
                  </span>
                  <Link to={`/catalog/${item.id}`} className="watchlist-title">
                    {item.name}
                  </Link>
                </div>

                <div className="watchlist-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-danger-soft"
                    onClick={() =>
                      dispatch({ type: "REMOVE_ITEM", payload: item.id })
                    }
                    title={t.removeFromWatchlist}
                    aria-label={t.removeFromWatchlist}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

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
          {t.logout}
        </button>
      </div>
    </div>
  );
}