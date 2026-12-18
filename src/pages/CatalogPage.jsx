import { Link } from "react-router-dom";
import { useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";
import { useWatchlist } from "../context/WatchlistContext";

function getBadgeClass(status) {
  if (status === "critical") return "badge badge-crit";
  if (status === "warning") return "badge badge-warn";
  return "badge badge-ok";
}

export default function CatalogPage() {
  const { servers } = useServers();
  const { t } = usePreferences();
  const { watchlist, dispatch } = useWatchlist();

  const toggleWatchlist = (server) => {
    const isSaved = watchlist.some((item) => item.id === server.id);
    if (isSaved) {
      dispatch({ type: "REMOVE_ITEM", payload: server.id });
    } else {
      dispatch({ type: "ADD_ITEM", payload: server });
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t.catalog}</h1>
        <p className="page-subtitle">
          Выберите узел для просмотра подробных метрик и параметров подключения.
        </p>
      </div>

      <div className="grid-2">
        {servers.map((server) => {
          const isSaved = watchlist.some((item) => item.id === server.id);

          return (
            <article key={server.id} className="card">
              <div className="card-top">
                <div>
                  <h2 className="server-name">{server.name}</h2>
                  <div className="server-meta" style={{ marginBottom: 0 }}>
                    {server.ip} · {server.os}
                  </div>
                </div>
                <span className={getBadgeClass(server.status)}>
                  {server.statusLabel}
                </span>
              </div>

              <div className="metric-row">
                <div className="metric-head">
                  <span className="metric-label">CPU</span>
                  <span className="metric-value">{server.cpu}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${server.cpu >= 85 ? "high" : ""}`}
                    style={{ width: `${Math.min(server.cpu, 100)}%` }}
                  />
                </div>
              </div>

              <div className="metric-row">
                <div className="metric-head">
                  <span className="metric-label">RAM</span>
                  <span className="metric-value">{server.ram}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${server.ram >= 85 ? "high" : ""}`}
                    style={{ width: `${Math.min(server.ram, 100)}%` }}
                  />
                </div>
              </div>

              <div className="card-footer">
                <span style={{ fontSize: 13, color: "var(--muted)" }}>
                  Регион: {server.region}
                </span>
                <div className="card-actions">
                  <button
                    type="button"
                    className={`btn-icon ${isSaved ? "is-saved" : ""}`}
                    onClick={() => toggleWatchlist(server)}
                    aria-label={isSaved ? t.removeFromWatchlist : t.addToWatchlist}
                    title={isSaved ? t.removeFromWatchlist : t.addToWatchlist}
                  >
                    {isSaved ? "♥" : "♡"}
                  </button>
                  <Link to={`/catalog/${server.id}`} className="btn btn-secondary">
                    Подробнее
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}