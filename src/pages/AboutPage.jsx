import { Link } from "react-router-dom";
import { useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";

export default function AboutPage() {
  const { servers } = useServers();
  const { t } = usePreferences();

  const avgCpu =
    servers.length > 0
      ? (
          servers.reduce((acc, item) => acc + Number(item.cpu || 0), 0) /
          servers.length
        ).toFixed(1)
      : "0.0";

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t.aboutTitle}</h1>
        <p className="page-subtitle">{t.aboutSubtitle}</p>
      </div>

      <section className="card" style={{ marginBottom: 20 }}>
        <div className="card-top">
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>{t.purposeTitle}</h2>
            <p style={{ color: "var(--muted)", margin: "6px 0 0", fontSize: 14 }}>
              {t.purposeText}
            </p>
          </div>
          <span className="badge badge-ok">SPA · React Router v6</span>
        </div>

        <div className="kv-list" style={{ marginBottom: 0 }}>
          <div className="kv-box">
            <span>{t.nodesInMonitoring}</span>
            <strong>{servers.length}</strong>
          </div>
          <div className="kv-box">
            <span>{t.avgCpuLoad}</span>
            <strong>{avgCpu}%</strong>
          </div>
          <div className="kv-box">
            <span>{t.critThreshold}</span>
            <strong>CPU ≥ 85%</strong>
          </div>
          <div className="kv-box">
            <span>{t.warnThreshold}</span>
            <strong>CPU ≥ 70%</strong>
          </div>
        </div>
      </section>

      <section className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 18 }}>{t.featuresTitle}</h2>
          <ul
            style={{
              margin: "12px 0 0",
              paddingLeft: "18px",
              color: "var(--muted)",
              fontSize: 14,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <li>
              <strong style={{ color: "var(--text)" }}>{t.featCatalogTitle}</strong>{" "}
              {t.featCatalogText} <code>/catalog/:id</code>.
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>{t.featMetricsTitle}</strong>{" "}
              {t.featMetricsText}
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>{t.featAdminTitle}</strong>{" "}
              {t.featAdminText}
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>{t.featValidationTitle}</strong>{" "}
              {t.featValidationText}
            </li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 18 }}>{t.sectionsTitle}</h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginTop: 12,
              fontSize: 14,
            }}
          >
            <div className="kv-box" style={{ padding: 12 }}>
              <span>{t.publicSections}</span>
              <strong>{t.publicSectionsValue}</strong>
            </div>
            <div className="kv-box" style={{ padding: 12 }}>
              <span>{t.authRedirects}</span>
              <strong>{t.authRedirectsValue}</strong>
            </div>
            <div className="kv-box" style={{ padding: 12 }}>
              <span>{t.protectedSection}</span>
              <strong>{t.protectedSectionValue}</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <strong>{t.readyCtaTitle}</strong>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>
              {t.readyCtaSubtitle}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link to="/catalog" className="btn btn-primary">
              {t.serverCatalogBtn}
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              {t.dashboard}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}