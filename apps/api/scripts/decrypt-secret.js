// Run on your own machine, so the private key never reaches the server:
//   node decrypt-secret.js private-key.pem "<encryptedValue>"
import { Buffer } from "node:buffer";
import { constants, createDecipheriv, privateDecrypt } from "node:crypto";
import { readFileSync } from "node:fs";
import process from "node:process";

const [keyFile, encryptedValue] = process.argv.slice(2);
const [encryptedAesKey, iv, authTag, encrypted] = encryptedValue
  .split(".")
  .map((part) => Buffer.from(part, "base64"));

const aesKey = privateDecrypt(
  {
    key: readFileSync(keyFile, "utf8"),
    padding: constants.RSA_PKCS1_OAEP_PADDING,
    oaepHash: "sha256",
  },
  encryptedAesKey,
);

const decipher = createDecipheriv("aes-256-gcm", aesKey, iv, {
  authTagLength: 16,
});
decipher.setAuthTag(authTag);

process.stdout.write(
  Buffer.concat([decipher.update(encrypted), decipher.final()]),
);
