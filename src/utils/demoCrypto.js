const encoder = new TextEncoder();

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function hashValue(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return toHex(digest);
}

export async function hashCredentials({ email, password }) {
  const normalizedEmail = (email || "").trim().toLowerCase();
  return hashValue(`${normalizedEmail}:${password ?? ""}`);
}
