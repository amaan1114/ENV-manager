import {
  constants,
  createCipheriv,
  generateKeyPair,
  publicEncrypt,
  randomBytes,
} from "node:crypto";
import { promisify } from "node:util";

const generateKeyPairAsync = promisify(generateKeyPair);

export function createKeyPair() {
  return generateKeyPairAsync("rsa", {
    modulusLength: 4096,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });
}

// RSA can only encrypt short text. So we encrypt the value with a one-time AES
// key, then encrypt that AES key with the public key.
// Result: "encryptedAesKey.iv.authTag.encryptedValue", each part in base64.
export function encryptValue(publicKey: string, value: string) {
  const aesKey = randomBytes(32);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", aesKey, iv);
  const encrypted = Buffer.concat([
    cipher.update(value, "utf8"),
    cipher.final(),
  ]);
  const encryptedAesKey = publicEncrypt(
    {
      key: publicKey,
      padding: constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    aesKey,
  );

  return [encryptedAesKey, iv, cipher.getAuthTag(), encrypted]
    .map((part) => part.toString("base64"))
    .join(".");
}
