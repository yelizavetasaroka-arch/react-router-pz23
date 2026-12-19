import { Link, useParams } from "react-router-dom";
import { useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";
import { useWatchlist } from "../context/WatchlistContext";

export default function CatalogItemPage() {
  const { id } = useParams();
  const { servers } = useServers();
  const { t } = usePreferences();
  const { watchlist, dispatch } = useWatchlist();
  const server = servers.find((item) => item.id === id);

  if (!server) {
    return (
      <div className="card">
        <h1 className="page-title">{t.nodeNotFound}</h1>
        <p className="page-subtitle" style={{ marginBottom: 18 }}>
          <strong>{id}</strong> {t.nodeNotFoundText}
        </p>
        <Link to="/catalog" className="btn btn-primary">
          {t.returnToCatalog}
        </Link>
      </div>
    );
  }

  const isSaved = watchlist.some((item) => item.id === server.id);

  const handleToggleWatchlist = () => {
    if (isSaved) {
      dispatch({ type: "REMOVE_ITEM", payload: server.id });
    } else {
      dispatch({ type: "ADD_ITEM", payload: server });
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{server.name}</h1>
        <p className="page-subtitle">
          {t.itemSubtitlePrefix} <code>id = {id}</code>
        </p>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-top">
          <div>
            <strong>{t.ipAddress}:</strong> {server.ip}
          </div>
          <span
            className={
              server.status === "critical"
                ? "badge badge-crit"
                : server.status === "warning"
                ? "badge badge-warn"
                : "badge badge-ok"
            }
          >
            {server.statusLabel}
          </span>
        </div>

        <div className="kv-list">
          <div className="kv-box">
            <span>{t.osLabel}</span>
            <strong>{server.os}</strong>
          </div>
          <div className="kv-box">
            <span>{t.cpuLoad}</span>
            <strong>{server.cpu}%</strong>
          </div>
          <div className="kv-box">
            <span>{t.ramUsage}</span>
            <strong>{server.ram}%</strong>
          </div>
          <div className="kv-box">
            <span>{t.diskUsed}</span>
            <strong>{server.disk}%</strong>
          </div>
          <div className="kv-box">
            <span>{t.networkTraffic}</span>
            <strong>{server.networkKbps} Kbps</strong>
          </div>
          <div className="kv-box">
            <span>{t.region}</span>
            <strong>{server.region}</strong>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <button
            type="button"
            className={`btn btn-secondary ${isSaved ? "is-saved" : ""}`}
            onClick={handleToggleWatchlist}
            style={{ padding: "8px 12px" }}
          >
            <span>{isSaved ? "♥" : "♡"}</span>
            <span>{isSaved ? t.removeFromWatchlist : t.addToWatchlist}</span>
          </button>
          <Link to="/catalog" className="btn btn-secondary">
            {t.backToCatalog}
          </Link>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: 18 }}>{t.metricsHistory}</h2>
        <div className="kv-list" style={{ marginBottom: 0 }}>
          {server.metricsHistory.map((item) => (
            <div key={item.id} className="kv-box">
              <span>{item.timestamp}</span>
              <strong>
                {t.cpu} {item.cpu}% · {t.ram} {item.ram}%
              </strong>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                {t.diskShort} {item.disk}% · {t.netShort} {item.networkKbps} Kbps
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}