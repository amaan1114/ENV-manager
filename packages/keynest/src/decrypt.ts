import { Buffer } from "node:buffer";
import { constants, createDecipheriv, privateDecrypt } from "node:crypto";

// The backend sends "encryptedAesKey.iv.authTag.encryptedValue" in base64.
// The private key unlocks the AES key, and the AES key unlocks the value.
function decryptValue(privateKey: string, encryptedValue: string) {
  const [encryptedAesKey, iv, authTag, encrypted] = encryptedValue
    .split(".")
    .map((part) => Buffer.from(part, "base64"));

  const aesKey = privateDecrypt(
    {
      key: privateKey,
      padding: constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "sha256",
    },
    encryptedAesKey!,
  );

  const decipher = createDecipheriv("aes-256-gcm", aesKey, iv!, {
    authTagLength: 16,
  });
  decipher.setAuthTag(authTag!);

  return Buffer.concat([
    decipher.update(encrypted!),
    decipher.final(),
  ]).toString("utf8");
}

// Turns { KEY: encryptedValue } into { KEY: value }.
export function decryptSecrets(
  privateKey: string,
  secrets: Record<string, string>,
) {
  return Object.fromEntries(
    Object.entries(secrets).map(([key, value]) => {
      try {
        return [key, decryptValue(privateKey, value)];
      } catch (error) {
        throw new Error(
          `Could not decrypt ${key}: check that the private key is complete and belongs to this environment`,
          { cause: error },
        );
      }
    }),
  );
}
