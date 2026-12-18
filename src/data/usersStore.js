import usersFromFile from "./users.json";
import { hashCredentials } from "../utils/demoCrypto";

const ADMIN_EMAIL = "admin@example.com";

async function readUsers() {
  try {
    const res = await fetch("/api/users");
    if (!res.ok) return usersFromFile;
    const data = await res.json();
    return Array.isArray(data) ? data : usersFromFile;
  } catch {
    return usersFromFile;
  }
}

export async function registerUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail === ADMIN_EMAIL.trim().toLowerCase()) {
    return {
      ok: false,
      error: "Этот адрес зарезервирован.",
    };
  }

  const credentialsHash = await hashCredentials({
    email: normalizedEmail,
    password,
  });

  const users = await readUsers();
  if (users.some((u) => u.email === normalizedEmail)) {
    return { ok: false, error: "Пользователь с такой почтой уже существует." };
  }

  const record = { email: normalizedEmail, credentialsHash };
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    return {
      ok: false,
      error: err.error || "Не удалось записать в users.json.",
    };
  }

  return { ok: true, user: record };
}

export async function verifyUserCredentials({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const inputHash = await hashCredentials({
    email: normalizedEmail,
    password,
  });

  const users = await readUsers();
  const matched = users.find(
    (u) => u.email === normalizedEmail && u.credentialsHash === inputHash,
  );

  if (!matched) return { ok: false };

  return {
    ok: true,
    email: matched.email,
    role: matched.email === ADMIN_EMAIL.trim().toLowerCase() ? "admin" : "user",
    credentialsHash: matched.credentialsHash,
  };
}
