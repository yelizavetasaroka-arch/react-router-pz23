import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useServers } from "../context/ServersContext";
import { usePreferences } from "../context/PreferencesContext";
import {
  FIELD_MAX_LENGTHS,
  capInputLength,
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

export default function AddServerForm() {
  const { addServer } = useServers();
  const { t } = usePreferences();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    ip: "",
    os: "Ubuntu 24.04 LTS",
    region: "eu-central-1a",
    cpu: "25.0",
    ram: "40.0",
    disk: "30.0",
    networkKbps: "950.0",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [createdId, setCreatedId] = useState(null);

  const handleChange = (fieldName, rawValue) => {
    const capped = capInputLength(fieldName, rawValue);
    setValues((prev) => ({ ...prev, [fieldName]: capped }));
    setFormError("");
    setCreatedId(null);

    const err = validateSingleField(fieldName, capped);
    setFieldErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleBlur = (fieldName) => {
    const err = validateSingleField(fieldName, values[fieldName]);
    setFieldErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    setCreatedId(null);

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
      const err = validateSingleField(key, values[key]);
      if (err) nextErrors[key] = err;
    }
    setFieldErrors(nextErrors);

    const { error, values: parsed } = validateServerForm(values);
    if (error) {
      setFormError(error);
      return;
    }

    const created = addServer(parsed);
    setCreatedId(created.id);
    setValues((prev) => ({ ...prev, name: "", ip: "" }));
    setFieldErrors({});
  };

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-top">
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>{t.addServerTitle}</h2>
          <p style={{ color: "var(--muted)", margin: "4px 0 0", fontSize: 14 }}>
            {t.addServerSubtitleBefore} <strong>admin</strong>.{" "}
            {t.addServerSubtitleAfter}
          </p>
        </div>
        <span className="badge badge-ok">{t.adminOnly}</span>
      </div>

      {formError && (
        <div
          className="notice"
          style={{
            background: "var(--danger-bg)",
            color: "var(--danger-text)",
            marginTop: 14,
          }}
        >
          {formError}
        </div>
      )}

      {createdId && (
        <div
          className="notice"
          style={{
            background: "var(--success-bg)",
            color: "var(--success-text)",
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <span>
            {t.serverAddedNotice} {createdId}).
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(`/catalog/${createdId}`)}
          >
            {t.openCard}
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ marginTop: 16 }}>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="srv-name">{t.nodeName}</label>
            <input
              id="srv-name"
              type="text"
              placeholder="srv-app-02"
              maxLength={FIELD_MAX_LENGTHS.name}
              value={values.name}
              style={fieldErrors.name ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
            />
            {fieldErrors.name && (
              <div style={fieldErrorStyle}>{fieldErrors.name}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="srv-ip">{t.ipAddress}</label>
            <input
              id="srv-ip"
              type="text"
              placeholder="192.168.1.50"
              maxLength={FIELD_MAX_LENGTHS.ip}
              value={values.ip}
              style={fieldErrors.ip ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("ip", e.target.value)}
              onBlur={() => handleBlur("ip")}
            />
            {fieldErrors.ip && (
              <div style={fieldErrorStyle}>{fieldErrors.ip}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="srv-os">{t.osLabel}</label>
            <input
              id="srv-os"
              type="text"
              maxLength={FIELD_MAX_LENGTHS.os}
              value={values.os}
              style={fieldErrors.os ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("os", e.target.value)}
              onBlur={() => handleBlur("os")}
            />
            {fieldErrors.os && (
              <div style={fieldErrorStyle}>{fieldErrors.os}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="srv-region">{t.region}</label>
            <input
              id="srv-region"
              type="text"
              maxLength={FIELD_MAX_LENGTHS.region}
              value={values.region}
              style={fieldErrors.region ? invalidInputStyle : undefined}
              onChange={(e) => handleChange("region", e.target.value)}
              onBlur={() => handleBlur("region")}
            />
            {fieldErrors.region && (
              <div style={fieldErrorStyle}>{fieldErrors.region}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="srv-cpu">{t.initialCpu}</label>
            <input
              id="srv-cpu"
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
            <label htmlFor="srv-ram">{t.initialRam}</label>
            <input
              id="srv-ram"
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
            <label htmlFor="srv-disk">{t.initialDisk}</label>
            <input
              id="srv-disk"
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
            <label htmlFor="srv-net">{t.networkKbpsLabel}</label>
            <input
              id="srv-net"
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

        <button type="submit" className="btn btn-primary">
          {t.addServerBtn}
        </button>
      </form>
    </div>
  );
}