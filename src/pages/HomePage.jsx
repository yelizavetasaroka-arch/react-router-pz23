import { Link } from "react-router-dom";
import { useServers } from "../context/ServersContext";

export default function HomePage() {
  const { servers } = useServers();
  const activeCount = servers.filter((s) => s.status === "active").length;
  const alertsCount = servers.filter((s) => s.status !== "active").length;

  return (
    <div>
      <section className="hero-card">
        <h1>Контроль состояния серверной инфраструктуры</h1>
        <p>
          Единая панель наблюдения за узлами, загрузкой вычислительных ресурсов
          и статусами сервисов с клиентской маршрутизацией на React Router v6.
        </p>
        <div className="hero-actions">
          <Link to="/catalog" className="btn btn-primary">
            Открыть каталог серверов
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            Перейти в панель управления
          </Link>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            Всего узлов
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{servers.length}</div>
        </div>

        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            Стабильная работа
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#166534" }}>
            {activeCount}
          </div>
        </div>

        <div className="card">
          <div className="server-meta" style={{ marginBottom: 6 }}>
            Требуют внимания
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#991b1b" }}>
            {alertsCount}
          </div>
        </div>
      </section>
    </div>
  );
}