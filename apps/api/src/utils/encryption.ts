import { createPublicKey } from "node:crypto";

// Secrets are encrypted and decrypted by clients. The server only checks that
// what it is given has the right shape.

// Returns the key as clean PEM text, or undefined if it isn't an RSA-4096
// public key.
export function parsePublicKey(pem: string) {
  // createPublicKey also accepts a private key, which we must never take.
  if (!pem.startsWith("-----BEGIN PUBLIC KEY-----")) return undefined;

  try {
    const key = createPublicKey(pem);
    if (key.asymmetricKeyType !== "rsa") return undefined;
    if (key.asymmetricKeyDetails?.modulusLength !== 4096) return undefined;
    return key.export({ type: "spki", format: "pem" }).toString();
  } catch {
    return undefined;
  }
}

// "encryptedAesKey.iv.authTag.encryptedValue", each part in base64.
export function isEncryptedValue(text: string) {
  const parts = text.split(".");
  if (parts.length !== 4) return false;
  if (!parts.every((part) => /^[A-Za-z0-9+/]+={0,2}$/.test(part))) return false;

  const [aesKey, iv, authTag] = parts.map(
    (part) => Buffer.from(part, "base64").length,
  );
  return aesKey === 512 && iv === 12 && authTag === 16;
}
