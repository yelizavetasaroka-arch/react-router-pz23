import { Link, useParams } from "react-router-dom";
import { useServers } from "../context/ServersContext";

export default function CatalogItemPage() {
  const { id } = useParams();
  const { servers } = useServers();
  const server = servers.find((item) => item.id === id);

  if (!server) {
    return (
      <div className="card">
        <h1 className="page-title">Узел не найден</h1>
        <p className="page-subtitle" style={{ marginBottom: 18 }}>
          Сервер с идентификатором <strong>{id}</strong> отсутствует в каталоге.
        </p>
        <Link to="/catalog" className="btn btn-primary">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{server.name}</h1>
        <p className="page-subtitle">
          Детальная карточка узла · параметр маршрута <code>id = {id}</code>
        </p>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-top">
          <div>
            <strong>IP-адрес:</strong> {server.ip}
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
            <span>Операционная система</span>
            <strong>{server.os}</strong>
          </div>
          <div className="kv-box">
            <span>Загрузка CPU</span>
            <strong>{server.cpu}%</strong>
          </div>
          <div className="kv-box">
            <span>Использование RAM</span>
            <strong>{server.ram}%</strong>
          </div>
          <div className="kv-box">
            <span>Занято на диске</span>
            <strong>{server.disk}%</strong>
          </div>
          <div className="kv-box">
            <span>Сетевой трафик</span>
            <strong>{server.networkKbps} Kbps</strong>
          </div>
          <div className="kv-box">
            <span>Регион</span>
            <strong>{server.region}</strong>
          </div>
        </div>

        <Link to="/catalog" className="btn btn-secondary">
          Назад к каталогу
        </Link>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: 18 }}>История замеров метрик</h2>
        <div className="kv-list" style={{ marginBottom: 0 }}>
          {server.metricsHistory.map((item) => (
            <div key={item.id} className="kv-box">
              <span>{item.timestamp}</span>
              <strong>
                CPU {item.cpu}% · RAM {item.ram}%
              </strong>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                Disk {item.disk}% · Net {item.networkKbps} Kbps
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}