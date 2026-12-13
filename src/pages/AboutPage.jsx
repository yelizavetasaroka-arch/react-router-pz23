import { Link } from "react-router-dom";
import { useServers } from "../context/ServersContext";

export default function AboutPage() {
  const { servers } = useServers();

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
        <h1 className="page-title">О системе ServerPulse Monitor</h1>
        <p className="page-subtitle">
          Клиентский интерфейс мониторинга серверных узлов, метрик нагрузки и
          ролевого управления инфраструктурой.
        </p>
      </div>

      <section className="card" style={{ marginBottom: 20 }}>
        <div className="card-top">
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Назначение платформы</h2>
            <p style={{ color: "var(--muted)", margin: "6px 0 0", fontSize: 14 }}>
              Веб-приложение позволяет отслеживать состояние серверов, фиксировать
              новые замеры ресурсов и управлять составом узлов без перезагрузки
              страницы.
            </p>
          </div>
          <span className="badge badge-ok">SPA · React Router v6</span>
        </div>

        <div className="kv-list" style={{ marginBottom: 0 }}>
          <div className="kv-box">
            <span>Узлов в мониторинге</span>
            <strong>{servers.length}</strong>
          </div>
          <div className="kv-box">
            <span>Средняя загрузка CPU</span>
            <strong>{avgCpu}%</strong>
          </div>
          <div className="kv-box">
            <span>Порог критической нагрузки</span>
            <strong>CPU ≥ 85%</strong>
          </div>
          <div className="kv-box">
            <span>Порог предупреждения</span>
            <strong>CPU ≥ 70%</strong>
          </div>
        </div>
      </section>

      <section className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 18 }}>
            Возможности интерфейса
          </h2>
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
              <strong style={{ color: "var(--text)" }}>Каталог и карточки:</strong>{" "}
              обзор узлов, индикаторы CPU/RAM, детальные параметры и история
              замеров по динамическому адресу <code>/catalog/:id</code>.
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>Добавление метрик:</strong>{" "}
              фиксация новых показателей CPU, RAM, Disk и Network с
              автоматическим пересчётом статуса узла.
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>
                Управление узлами (admin):
              </strong>{" "}
              создание, редактирование и удаление серверов в защищённой панели
              управления.
            </li>
            <li>
              <strong style={{ color: "var(--text)" }}>Валидация полей:</strong>{" "}
              ограничение длины ввода, проверка IPv4 и числовых диапазонов в
              реальном времени.
            </li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 18 }}>Разделы и доступ</h2>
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
              <span>Публичные разделы</span>
              <strong>Главная (/), Каталог (/catalog), О проекте (/about)</strong>
            </div>
            <div className="kv-box" style={{ padding: 12 }}>
              <span>Авторизация и редиректы</span>
              <strong>Вход (/login) с возвратом на запрошенный маршрут</strong>
            </div>
            <div className="kv-box" style={{ padding: 12 }}>
              <span>Защищённый раздел</span>
              <strong>Панель управления (/dashboard) по флагу isAuth</strong>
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
            <strong>Готова проверить работу узлов и метрик?</strong>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>
              Перейдите в каталог серверов или откройте защищённую панель
              управления.
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link to="/catalog" className="btn btn-primary">
              Каталог серверов
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Панель управления
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}