import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import {
  deleteMachineRow,
  insertMachine,
  selectMachine,
  selectMachineByClientId,
  selectMachines,
  selectUserEnvironment,
} from "./machine.repo.js";

// A fast hash is fine here: the secret is long and random, so it can't be guessed.
function hashSecret(secret: string) {
  return createHash("sha256").update(secret).digest("hex");
}

const tokenLifetimeSeconds = 15 * 60;

// Returns a short-lived token, or undefined if the credentials are wrong.
export async function authenticateMachine(
  clientId: string,
  clientSecret: string,
) {
  const machine = await selectMachineByClientId(clientId);
  if (!machine) return undefined;

  // Compares in constant time, so response timing reveals nothing.
  const matches = timingSafeEqual(
    Buffer.from(hashSecret(clientSecret)),
    Buffer.from(machine.clientSecretHash),
  );
  if (!matches) return undefined;

  const token = jwt.sign(
    { machineId: machine.id, environmentId: machine.environmentId },
    env.machineJwtSecret,
    { algorithm: "HS256", expiresIn: tokenLifetimeSeconds },
  );

  return { token, expiresIn: tokenLifetimeSeconds };
}

export async function createMachine(
  userId: string,
  environmentId: string,
  name: string,
) {
  const environment = await selectUserEnvironment(userId, environmentId);
  if (!environment) return undefined;

  const clientSecret = randomBytes(32).toString("base64url");
  const machine = await insertMachine({
    projectId: environment.projectId,
    environmentId: environment.id,
    name,
    clientId: randomBytes(16).toString("hex"),
    clientSecretHash: hashSecret(clientSecret),
  });

  // The only time the plain secret is returned. We store just its hash.
  return { ...machine, clientSecret };
}

export function listMachines(userId: string) {
  return selectMachines(userId);
}

export function findMachine(userId: string, id: string) {
  return selectMachine(userId, id);
}

export async function removeMachine(userId: string, id: string) {
  const machine = await selectMachine(userId, id);
  if (machine) await deleteMachineRow(machine.id);
  return machine;
}
