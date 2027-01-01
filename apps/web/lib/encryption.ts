// End-to-end encryption, done in the browser with Web Crypto. The server only
// ever gets the public key and encrypted values.

const rsa = { name: "RSA-OAEP", hash: "SHA-256" };

const toBase64 = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(
    Array.from(new Uint8Array(bytes), (b) => String.fromCharCode(b)).join(""),
  );

const fromBase64 = (text: string) =>
  Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

const toPem = (label: string, der: ArrayBuffer) =>
  `-----BEGIN ${label}-----\n${toBase64(der)
    .match(/.{1,64}/g)!
    .join("\n")}\n-----END ${label}-----\n`;

const fromPem = (pem: string) =>
  fromBase64(pem.replace(/-----[^-]+-----|\s/g, ""));

export async function createKeyPair() {
  const { publicKey, privateKey } = await crypto.subtle.generateKey(
    { ...rsa, modulusLength: 4096, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["encrypt", "decrypt"],
  );

  return {
    publicKey: toPem(
      "PUBLIC KEY",
      await crypto.subtle.exportKey("spki", publicKey),
    ),
    privateKey: toPem(
      "PRIVATE KEY",
      await crypto.subtle.exportKey("pkcs8", privateKey),
    ),
  };
}

// RSA can only encrypt short text. So we encrypt the value with a one-time AES
// key, then encrypt that AES key with the public key.
// Result: "encryptedAesKey.iv.authTag.encryptedValue", each part in base64.
export async function encryptValue(publicKey: string, value: string) {
  const rsaKey = await crypto.subtle.importKey(
    "spki",
    fromPem(publicKey),
    rsa,
    false,
    ["encrypt"],
  );
  const aesKey = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const gcmKey = await crypto.subtle.importKey(
    "raw",
    aesKey,
    "AES-GCM",
    false,
    ["encrypt"],
  );

  // Web Crypto puts the 16-byte auth tag at the end of the encrypted bytes.
  const sealed = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      gcmKey,
      new TextEncoder().encode(value),
    ),
  );
  const encryptedAesKey = await crypto.subtle.encrypt(rsa, rsaKey, aesKey);

  return [encryptedAesKey, iv, sealed.slice(-16), sealed.slice(0, -16)]
    .map(toBase64)
    .join(".");
}
