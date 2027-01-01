import type { NextFunction, Request, Response } from "express";
import { isEncryptedValue } from "../../utils/encryption.js";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import {
  changeSecret,
  createSecret,
  findSecret,
  getMachineSecrets,
  listSecrets,
  removeSecret,
} from "./secrets.service.js";

type SecretRequest = Request<{ id: string }>;

// Reads a required text field from the request body.
function readField(req: Request, res: Response, field: string) {
  const text = req.body?.[field];
  if (typeof text !== "string" || !text) {
    throw new HttpError(req, res, 400, `${field} is required`);
  }
  return text;
}

function readEncryptedValue(req: Request, res: Response) {
  const value = readField(req, res, "encryptedValue");
  if (!isEncryptedValue(value)) {
    throw new HttpError(req, res, 400, "encryptedValue is not valid");
  }
  return value;
}

export async function machineSecretsController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const secrets = await getMachineSecrets(res.locals.environmentId);
    httpResponse(req, res, 200, "OK", secrets);
  } catch (error) {
    next(error);
  }
}

export async function createSecretController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const secret = await createSecret(
      res.locals.user.id,
      readField(req, res, "environmentId"),
      readField(req, res, "key"),
      readEncryptedValue(req, res),
    );
    if (!secret) throw new HttpError(req, res, 404, "Environment not found");
    httpResponse(req, res, 201, "Secret created", secret);
  } catch (error) {
    next(error);
  }
}

export async function listSecretsController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const secrets = await listSecrets(res.locals.user.id);
    httpResponse(req, res, 200, "OK", secrets);
  } catch (error) {
    next(error);
  }
}

export async function getSecretController(
  req: SecretRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const secret = await findSecret(res.locals.user.id, req.params.id);
    if (!secret) throw new HttpError(req, res, 404, "Secret not found");
    httpResponse(req, res, 200, "OK", secret);
  } catch (error) {
    next(error);
  }
}

export async function updateSecretController(
  req: SecretRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const value = readEncryptedValue(req, res);
    const userId = res.locals.user.id;
    const secret = await changeSecret(userId, req.params.id, value);
    if (!secret) throw new HttpError(req, res, 404, "Secret not found");
    httpResponse(req, res, 200, "Secret updated", secret);
  } catch (error) {
    next(error);
  }
}

export async function deleteSecretController(
  req: SecretRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const secret = await removeSecret(res.locals.user.id, req.params.id);
    if (!secret) throw new HttpError(req, res, 404, "Secret not found");
    httpResponse(req, res, 200, "Secret deleted");
  } catch (error) {
    next(error);
  }
}
