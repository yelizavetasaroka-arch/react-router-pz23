import { Link } from "react-router-dom";
import { useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";

export default function HomePage() {
  const { servers } = useServers();
  const { t } = usePreferences();
  const activeCount = servers.filter((s) => s.status === "active").length;
  const alertsCount = servers.filter((s) => s.status !== "active").length;

  return (
    <div>
      <section className="hero-card">
        <h1>{t.heroTitle}</h1>
        <p>{t.heroSubtitle}</p>
        <div className="hero-actions">
          <Link to="/catalog" className="btn btn-primary">
            {t.openCatalog}
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            {t.openDashboard}
          </Link>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            {t.totalNodes}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{servers.length}</div>
        </div>

        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            {t.stableWork}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#166534" }}>
            {activeCount}
          </div>
        </div>

        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            {t.needAttention}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#991b1b" }}>
            {alertsCount}
          </div>
        </div>
      </section>
    </div>
  );
}