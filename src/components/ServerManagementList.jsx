import { useState } from "react";
import { Link } from "react-router-dom";
import { getStatusLabel, useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";
import {
  FIELD_MAX_LENGTHS,
  capInputLength,
  validateMetrics,
  validateServerForm,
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

export default function ServerManagementList({ canManage }) {
  const { servers, addMetric, updateServer, deleteServer } = useServers();
  const { t } = usePreferences();

  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [editErrors, setEditErrors] = useState({});
  const [editFormError, setEditFormError] = useState("");

  const [metricServerId, setMetricServerId] = useState(null);
  const [metricDraft, setMetricDraft] = useState({
    cpu: "65.0",
    ram: "70.0",
    disk: "45.0",
    networkKbps: "1500.0",
  });
  const [metricErrors, setMetricErrors] = useState({});
  const [metricFormError, setMetricFormError] = useState("");
  const [notice, setNotice] = useState("");

  const startEdit = (server) => {
    setNotice("");
    setMetricServerId(null);
    setEditFormError("");
    setEditErrors({});
    setEditingId(server.id);
    setEditDraft({
      name: server.name,
      ip: server.ip,
      os: server.os,
      region: server.region,
      cpu: String(server.cpu),
      ram: String(server.ram),
      disk: String(server.disk),
      networkKbps: String(server.networkKbps),
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
    setEditErrors({});
    setEditFormError("");
  };

  const handleEditChange = (fieldName, rawValue) => {
    const capped = capInputLength(fieldName, rawValue);
    setEditDraft((prev) => ({ ...prev, [fieldName]: capped }));
    setEditFormError("");
    setEditErrors((prev) => ({
      ...prev,
      [fieldName]: validateSingleField(fieldName, capped),
    }));
  };

  const handleSaveEdit = (e, serverId) => {
    e.preventDefault();
    setEditFormError("");

    const keys = [
      "name",
      "ip",
      "os",
      "region",
      "cpu",
      "ram",
      "disk",
      "networkKbps",
    ];
    const nextErrors = {};
    for (const key of keys) {
      const err = validateSingleField(key, editDraft[key]);
      if (err) nextErrors[key] = err;
    }
    setEditErrors(nextErrors);

    const { error, values } = validateServerForm(editDraft);
    if (error) {
      setEditFormError(error);
      return;
    }

    updateServer(serverId, values);
    setEditingId(null);
    setEditDraft(null);
    setEditErrors({});
    setNotice(t.nodeUpdatedNotice(values.name));
  };

  const openMetricBox = (server) => {
    setNotice("");
    cancelEdit();
    setMetricFormError("");
    setMetricErrors({});
    setMetricServerId(server.id);
    setMetricDraft({
      cpu: String(server.cpu),
      ram: String(server.ram),
      disk: String(server.disk),
      networkKbps: String(server.networkKbps),
    });
  };

  const handleMetricChange = (fieldName, rawValue) => {
    const capped = capInputLength(fieldName, rawValue);
    setMetricDraft((prev) => ({ ...prev, [fieldName]: capped }));
    setMetricFormError("");
    setMetricErrors((prev) => ({
      ...prev,
      [fieldName]: validateSingleField(fieldName, capped),
    }));
  };

  const handleSaveMetric = (e, server) => {
    e.preventDefault();
    setMetricFormError("");

    const keys = ["cpu", "ram", "disk", "networkKbps"];
    const nextErrors = {};
    for (const key of keys) {
      const err = validateSingleField(key, metricDraft[key]);
      if (err) nextErrors[key] = err;
    }
    setMetricErrors(nextErrors);

    const { error, values } = validateMetrics(metricDraft);
    if (error) {
      setMetricFormError(error);
      return;
    }

    addMetric({ serverId: server.id, ...values });
    setMetricServerId(null);
    setMetricErrors({});
    setNotice(t.metricAddedNotice(server.name));
  };

  const handleDelete = (server) => {
    if (!window.confirm(t.deleteConfirm(server.name, server.ip))) {
      return;
    }
    if (editingId === server.id) cancelEdit();
    if (metricServerId === server.id) setMetricServerId(null);
    deleteServer(server.id);
    setNotice(t.nodeDeletedNotice(server.name));
  };

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <h2 style={{ marginTop: 0, fontSize: 18 }}>{t.crudTitle}</h2>
      <p style={{ color: "var(--muted)", marginTop: 4, marginBottom: 16 }}>
        {t.crudSubtitleBefore}
        <code>admin</code>
        {t.crudSubtitleAfter}
      </p>

      {notice && (
        <div
          className="notice"
          style={{ background: "var(--success-bg)", color: "var(--success-text)" }}
        >
          {notice}
        </div>
      )}

      {servers.length === 0 ? (
        <p style={{ color: "var(--muted)", marginBottom: 0 }}>
          {t.emptyServers}
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {servers.map((server) => {
            const isEditing = editingId === server.id && editDraft;
            const isAddingMetric = metricServerId === server.id;

            return (
              <div key={server.id} className="kv-box">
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
                    <strong>{server.name}</strong>{" "}
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>
                      ({server.ip} · {server.region})
                    </span>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--muted)",
                        marginTop: 4,
                      }}
                    >
                      {t.cpu}: <strong>{server.cpu}%</strong> · {t.ram}:{" "}
                      <strong>{server.ram}%</strong> · {t.diskShort}:{" "}
                      <strong>{server.disk}%</strong> ·{" "}
                      {getStatusLabel(server.status, t)}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <Link
                      to={`/catalog/${server.id}`}
                      className="btn btn-secondary"
                    >
                      {t.cardBtn}
                    </Link>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        isAddingMetric
                          ? setMetricServerId(null)
                          : openMetricBox(server)
                      }
                    >
                      {t.addMetricBtn}
                    </button>
                    {canManage && (
                      <>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() =>
                            isEditing ? cancelEdit() : startEdit(server)
                          }
                        >
                          {t.editBtn}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{
                            color: "var(--danger-text)",
                            borderColor: "#fecaca",
                          }}
                          onClick={() => handleDelete(server)}
                        >
                          {t.deleteBtn}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isAddingMetric && (
                  <form
                    onSubmit={(e) => handleSaveMetric(e, server)}
                    noValidate
                    style={{
                      marginTop: 14,
                      paddingTop: 14,
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: 10 }}>
                      {t.newMetricFor} {server.name}
                    </div>

                    {metricFormError && (
                      <div
                        className="notice"
                        style={{
                          background: "var(--danger-bg)",
                          color: "var(--danger-text)",
                        }}
                      >
                        {metricFormError}
                      </div>
                    )}

                    <div className="grid-2">
                      <div className="field">
                        <label>{t.cpu} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.cpu}
                          value={metricDraft.cpu}
                          style={
                            metricErrors.cpu ? invalidInputStyle : undefined
                          }
                          onChange={(e) =>
                            handleMetricChange("cpu", e.target.value)
                          }
                        />
                        {metricErrors.cpu && (
                          <div style={fieldErrorStyle}>{metricErrors.cpu}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.ram} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.ram}
                          value={metricDraft.ram}
                          style={
                            metricErrors.ram ? invalidInputStyle : undefined
                          }
                          onChange={(e) =>
                            handleMetricChange("ram", e.target.value)
                          }
                        />
                        {metricErrors.ram && (
                          <div style={fieldErrorStyle}>{metricErrors.ram}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.diskShort} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.disk}
                          value={metricDraft.disk}
                          style={
                            metricErrors.disk ? invalidInputStyle : undefined
                          }
                          onChange={(e) =>
                            handleMetricChange("disk", e.target.value)
                          }
                        />
                        {metricErrors.disk && (
                          <div style={fieldErrorStyle}>{metricErrors.disk}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.networkKbpsLabel}</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.networkKbps}
                          value={metricDraft.networkKbps}
                          style={
                            metricErrors.networkKbps
                              ? invalidInputStyle
                              : undefined
                          }
                          onChange={(e) =>
                            handleMetricChange("networkKbps", e.target.value)
                          }
                        />
                        {metricErrors.networkKbps && (
                          <div style={fieldErrorStyle}>
                            {metricErrors.networkKbps}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 10 }}>
                      <button type="submit" className="btn btn-primary">
                        {t.saveMetricBtn}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setMetricServerId(null)}
                      >
                        {t.closeBtn}
                      </button>
                    </div>
                  </form>
                )}

                {isEditing && (
                  <form
                    onSubmit={(e) => handleSaveEdit(e, server.id)}
                    noValidate
                    style={{
                      marginTop: 14,
                      paddingTop: 14,
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: 10 }}>
                      {t.editNodeTitle}
                    </div>

                    {editFormError && (
                      <div
                        className="notice"
                        style={{
                          background: "var(--danger-bg)",
                          color: "var(--danger-text)",
                        }}
                      >
                        {editFormError}
                      </div>
                    )}

                    <div className="grid-2">
                      <div className="field">
                        <label>{t.nodeName}</label>
                        <input
                          type="text"
                          maxLength={FIELD_MAX_LENGTHS.name}
                          value={editDraft.name}
                          style={
                            editErrors.name ? invalidInputStyle : undefined
                          }
                          onChange={(e) =>
                            handleEditChange("name", e.target.value)
                          }
                        />
                        {editErrors.name && (
                          <div style={fieldErrorStyle}>{editErrors.name}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.ipAddress}</label>
                        <input
                          type="text"
                          maxLength={FIELD_MAX_LENGTHS.ip}
                          value={editDraft.ip}
                          style={editErrors.ip ? invalidInputStyle : undefined}
                          onChange={(e) =>
                            handleEditChange("ip", e.target.value)
                          }
                        />
                        {editErrors.ip && (
                          <div style={fieldErrorStyle}>{editErrors.ip}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.osShort}</label>
                        <input
                          type="text"
                          maxLength={FIELD_MAX_LENGTHS.os}
                          value={editDraft.os}
                          style={editErrors.os ? invalidInputStyle : undefined}
                          onChange={(e) =>
                            handleEditChange("os", e.target.value)
                          }
                        />
                        {editErrors.os && (
                          <div style={fieldErrorStyle}>{editErrors.os}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.region}</label>
                        <input
                          type="text"
                          maxLength={FIELD_MAX_LENGTHS.region}
                          value={editDraft.region}
                          style={
                            editErrors.region ? invalidInputStyle : undefined
                          }
                          onChange={(e) =>
                            handleEditChange("region", e.target.value)
                          }
                        />
                        {editErrors.region && (
                          <div style={fieldErrorStyle}>{editErrors.region}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.cpu} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.cpu}
                          value={editDraft.cpu}
                          style={editErrors.cpu ? invalidInputStyle : undefined}
                          onChange={(e) =>
                            handleEditChange("cpu", e.target.value)
                          }
                        />
                        {editErrors.cpu && (
                          <div style={fieldErrorStyle}>{editErrors.cpu}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.ram} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.ram}
                          value={editDraft.ram}
                          style={editErrors.ram ? invalidInputStyle : undefined}
                          onChange={(e) =>
                            handleEditChange("ram", e.target.value)
                          }
                        />
                        {editErrors.ram && (
                          <div style={fieldErrorStyle}>{editErrors.ram}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.diskShort} (%)</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.disk}
                          value={editDraft.disk}
                          style={editErrors.disk ? invalidInputStyle : undefined}
                          onChange={(e) =>
                            handleEditChange("disk", e.target.value)
                          }
                        />
                        {editErrors.disk && (
                          <div style={fieldErrorStyle}>{editErrors.disk}</div>
                        )}
                      </div>

                      <div className="field">
                        <label>{t.networkKbpsLabel}</label>
                        <input
                          type="text"
                          inputMode="decimal"
                          maxLength={FIELD_MAX_LENGTHS.networkKbps}
                          value={editDraft.networkKbps}
                          style={
                            editErrors.networkKbps
                              ? invalidInputStyle
                              : undefined
                          }
                          onChange={(e) =>
                            handleEditChange("networkKbps", e.target.value)
                          }
                        />
                        {editErrors.networkKbps && (
                          <div style={fieldErrorStyle}>
                            {editErrors.networkKbps}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 10 }}>
                      <button type="submit" className="btn btn-primary">
                        {t.saveBtn}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={cancelEdit}
                      >
                        {t.cancelBtn}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}