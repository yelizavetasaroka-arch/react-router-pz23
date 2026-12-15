const encoder = new TextEncoder();
const decoder = new TextDecoder();
const KEY_STORAGE = "demo_aes_key_v1";

function toBase64(bytes) {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function fromBase64(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function getKey() {
  const saved = sessionStorage.getItem(KEY_STORAGE);
  if (saved) {
    return crypto.subtle.importKey("raw", fromBase64(saved), "AES-GCM", false, [
      "encrypt",
      "decrypt",
    ]);
  }
  const rawKey = crypto.getRandomValues(new Uint8Array(32));
  sessionStorage.setItem(KEY_STORAGE, toBase64(rawKey));
  return crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
}

export async function encryptCredentials(payload) {
  const key = await getKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = encoder.encode(JSON.stringify(payload));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    data,
  );

  return JSON.stringify({
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(cipher)),
  });
}

export async function decryptCredentials(cipherText) {
  const key = await getKey();
  const { iv, data } = JSON.parse(cipherText);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(iv) },
    key,
    new Uint8Array(data),
  );
  return JSON.parse(decoder.decode(plain));
}
