export const FIELD_MAX_LENGTHS = {
  name: 32,
  ip: 15,
  os: 40,
  region: 32,
  cpu: 5,
  ram: 5,
  disk: 5,
  networkKbps: 8,
  email: 64,
  password: 64,
};

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

const HOSTNAME_REGEX = /^[a-zA-Z0-9._-]{2,32}$/;
const TEXT_FIELD_REGEX = /^[a-zA-Zа-яА-ЯёЁ0-9 .,_/-]{2,40}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function capInputLength(fieldName, rawValue) {
  const maxLen = FIELD_MAX_LENGTHS[fieldName];
  const str = String(rawValue ?? "");
  return typeof maxLen === "number" ? str.slice(0, maxLen) : str;
}

export function parseFiniteNumber(raw) {
  if (raw === "" || raw === null || raw === undefined) return NaN;
  const normalized = String(raw).trim().replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) return NaN;
  return Number(normalized);
}

export function validateSingleField(fieldName, rawValue) {
  const maxLen = FIELD_MAX_LENGTHS[fieldName];
  const rawStr = String(rawValue ?? "");
  const str = rawStr.trim();

  if (typeof maxLen === "number" && rawStr.length > maxLen) {
    return `Максимум ${maxLen} символов.`;
  }

  switch (fieldName) {
    case "name": {
      if (!str) return "Укажите имя сервера.";
      if (!HOSTNAME_REGEX.test(str)) {
        return `От 2 до ${FIELD_MAX_LENGTHS.name} символов: латиница, цифры, точки, дефисы, подчёркивания.`;
      }
      return "";
    }
    case "ip": {
      if (!str) return "Укажите IP-адрес сервера.";
      if (!IPV4_REGEX.test(str)) {
        return "Некорректный IPv4 (пример: 192.168.1.50).";
      }
      return "";
    }
    case "os": {
      if (!str) return "Укажите операционную систему.";
      if (!TEXT_FIELD_REGEX.test(str) || str.length > FIELD_MAX_LENGTHS.os) {
        return `От 2 до ${FIELD_MAX_LENGTHS.os} допустимых символов.`;
      }
      return "";
    }
    case "region": {
      if (!str) return "Укажите регион узла.";
      if (
        !TEXT_FIELD_REGEX.test(str) ||
        str.length > FIELD_MAX_LENGTHS.region
      ) {
        return `От 2 до ${FIELD_MAX_LENGTHS.region} допустимых символов.`;
      }
      return "";
    }
    case "cpu": {
      const num = parseFiniteNumber(rawValue);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        return "CPU должен быть числом от 0 до 100%.";
      }
      return "";
    }
    case "ram": {
      const num = parseFiniteNumber(rawValue);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        return "RAM должен быть числом от 0 до 100%.";
      }
      return "";
    }
    case "disk": {
      const num = parseFiniteNumber(rawValue);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        return "Disk должен быть числом от 0 до 100%.";
      }
      return "";
    }
    case "networkKbps": {
      const num = parseFiniteNumber(rawValue);
      if (Number.isNaN(num) || num < 0 || num > 10_000_000) {
        return "Трафик должен быть числом от 0 до 10 000 000 Kbps.";
      }
      return "";
    }
    case "email": {
      if (!str) return "Введите электронную почту.";
      if (!EMAIL_REGEX.test(str)) {
        return "Введите корректный адрес электронной почты.";
      }
      return "";
    }
    case "password": {
      if (!rawStr.trim()) return "Введите пароль.";
      if (rawStr.trim().length < 4) {
        return "Пароль должен содержать не менее 4 символов.";
      }
      return "";
    }
    default:
      return "";
  }
}

export function validateMetrics({ cpu, ram, disk, networkKbps }) {
  const order = ["cpu", "ram", "disk", "networkKbps"];
  for (const key of order) {
    const err = validateSingleField(key, { cpu, ram, disk, networkKbps }[key]);
    if (err) return { error: err };
  }

  return {
    values: {
      cpu: parseFiniteNumber(cpu),
      ram: parseFiniteNumber(ram),
      disk: parseFiniteNumber(disk),
      networkKbps: parseFiniteNumber(networkKbps),
    },
  };
}

export function validateServerForm(fields) {
  const order = [
    "name",
    "ip",
    "os",
    "region",
    "cpu",
    "ram",
    "disk",
    "networkKbps",
  ];
  for (const key of order) {
    const err = validateSingleField(key, fields[key]);
    if (err) return { error: err };
  }

  return {
    values: {
      name: String(fields.name).trim(),
      ip: String(fields.ip).trim(),
      os: String(fields.os).trim(),
      region: String(fields.region).trim(),
      cpu: parseFiniteNumber(fields.cpu),
      ram: parseFiniteNumber(fields.ram),
      disk: parseFiniteNumber(fields.disk),
      networkKbps: parseFiniteNumber(fields.networkKbps),
    },
  };
}
