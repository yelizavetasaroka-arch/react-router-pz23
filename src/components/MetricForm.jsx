import { useEffect, useState } from "react";
import { useServers } from "../context/ServersContext";
import {
  FIELD_MAX_LENGTHS,
  capInputLength,
  validateMetrics,
  validateSingleField,
} from "../utils/validation";

const fieldErrorStyle = {
  color: "var(--danger-text)",
  fontSize: "12px",
  marginTop: "5px",
  fontWeight: 500,
};

const invalidInputStyle = {
  borderColor: "#dc2626",
  boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.12)",
};

export default function MetricForm() {
  const { servers, addMetric } = useServers();

  const [serverId, setServerId] = useState(servers[0]?.id || "");
  const [values, setValues] = useState({
    cpu: "65.0",
    ram: "70.0",
    disk: "45.0",
    networkKbps: "1500.0",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    if (!servers.some((s) => s.id === serverId)) {
      setServerId(servers[0]?.id || "");
    }
  }, [servers, serverId]);

  const handleChange = (fieldName, rawValue) => {
    const capped = capInputLength(fieldName, rawValue);
    setValues((prev) => ({ ...prev, [fieldName]: capped }));
    setError("");
    setSavedMessage("");

    const err = validateSingleField(fieldName, capped);
    setFieldErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleBlur = (fieldName) => {
    const err = validateSingleField(fieldName, values[fieldName]);
    setFieldErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSavedMessage("");

    if (!serverId || !servers.some((s) => s.id === serverId)) {
      setError("Выберите существующий сервер из списка.");
      return;
    }

    const keys = ["cpu", "ram", "disk", "networkKbps"];
    const nextErrors = {};
    for (const key of keys) {
      const err = validateSingleField(key, values[key]);
      if (err) nextErrors[key] = err;
    }
    setFieldErrors(nextErrors);

    const { error: validationError, values: parsed } = validateMetrics(values);
    if (validationError) {
      setError(validationError);
      return;
    }

    addMetric({
      serverId,
      ...parsed,
    });

    const targetServer = servers.find((s) => s.id === serverId);
    setSavedMessage(
      `Метрика добавлена для узла ${targetServer?.name || serverId}.`
    );
  };

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <h2 style={{ marginTop: 0, fontSize: 18 }}>Добавить метрику</h2>
      <p style={{ color: "var(--muted)", marginTop: 4, marginBottom: 18 }}>
        Новая метрика обновит текущие показатели узла в каталоге и карточке
        сервера.
      </p>

      {error && (
        <div
          className="notice"
          style={{ background: "var(--danger-bg)", color: "var(--danger-text)" }}
        >
          {error}
        </div>
      )}

      {savedMessage && (
        <div
          className="notice"
          style={{ background: "var(--success-bg)", color: "var(--success-text)" }}
        >
          {savedMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="metric-server">Сервер</label>
            <select
              id="metric-server"
              value={serverId}
              onChange={(e) => setServerId(e.target.value)}
              disabled={servers.length === 0}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                fontSize: "14px",
                background: "var(--surface)",
              }}
            >
              {servers.length === 0 ? (
                <option value="">Нет доступных серверов</option>
              ) : (
                servers.map((server) => (
                  <option key={server.id} value={server.id}>
                    {server.name} ({server.ip})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="field">
            <label htmlFor="metric-cpu">CPU (%)</label>
            <input
              id="metric-cpu"
              type="text"
              inputMode="decimal"
              maxLength={FIELD_MAX_LENGTHS.cpu}
              value={values.cpu}
              style={fieldErrors.cpu ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("cpu", e.target.value)}
              onBlur={() => handleBlur("cpu")}
            />
            {fieldErrors.cpu && (
              <div style={fieldErrorStyle}>{fieldErrors.cpu}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="metric-ram">RAM (%)</label>
            <input
              id="metric-ram"
              type="text"
              inputMode="decimal"
              maxLength={FIELD_MAX_LENGTHS.ram}
              value={values.ram}
              style={fieldErrors.ram ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("ram", e.target.value)}
              onBlur={() => handleBlur("ram")}
            />
            {fieldErrors.ram && (
              <div style={fieldErrorStyle}>{fieldErrors.ram}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="metric-disk">Disk (%)</label>
            <input
              id="metric-disk"
              type="text"
              inputMode="decimal"
              maxLength={FIELD_MAX_LENGTHS.disk}
              value={values.disk}
              style={fieldErrors.disk ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("disk", e.target.value)}
              onBlur={() => handleBlur("disk")}
            />
            {fieldErrors.disk && (
              <div style={fieldErrorStyle}>{fieldErrors.disk}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="metric-net">Network (Kbps)</label>
            <input
              id="metric-net"
              type="text"
              inputMode="decimal"
              maxLength={FIELD_MAX_LENGTHS.networkKbps}
              value={values.networkKbps}
              style={fieldErrors.networkKbps ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("networkKbps", e.target.value)}
              onBlur={() => handleBlur("networkKbps")}
            />
            {fieldErrors.networkKbps && (
              <div style={fieldErrorStyle}>{fieldErrors.networkKbps}</div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={servers.length === 0}
        >
          Сохранить метрику
        </button>
      </form>
    </div>
  );
}