import type { NextFunction, Request, Response } from "express";
import { parsePublicKey } from "../../utils/encryption.js";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import {
  createEnvironment,
  findEnvironment,
  findPublicKey,
  listEnvironments,
  removeEnvironment,
  renameEnvironment,
} from "./environment.service.js";

type EnvironmentRequest = Request<{ id: string }>;

function readName(req: Request, res: Response) {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim()) {
    throw new HttpError(req, res, 400, "Environment name is required");
  }
  return name.trim();
}

export async function createEnvironmentController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const name = readName(req, res);
    const projectId = req.body.projectId;
    if (typeof projectId !== "string") {
      throw new HttpError(req, res, 400, "projectId is required");
    }

    const publicKey =
      typeof req.body.publicKey === "string"
        ? parsePublicKey(req.body.publicKey)
        : undefined;
    if (!publicKey) {
      throw new HttpError(req, res, 400, "An RSA-4096 publicKey is required");
    }

    const userId = res.locals.user.id;
    const environment = await createEnvironment(
      userId,
      projectId,
      name,
      publicKey,
    );
    if (!environment) throw new HttpError(req, res, 404, "Project not found");
    httpResponse(req, res, 201, "Environment created", environment);
  } catch (error) {
    next(error);
  }
}

export async function listEnvironmentsController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const environments = await listEnvironments(res.locals.user.id);
    httpResponse(req, res, 200, "OK", environments);
  } catch (error) {
    next(error);
  }
}

export async function getEnvironmentController(
  req: EnvironmentRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = res.locals.user.id;
    const environment = await findEnvironment(userId, req.params.id);
    if (!environment) {
      throw new HttpError(req, res, 404, "Environment not found");
    }
    httpResponse(req, res, 200, "OK", environment);
  } catch (error) {
    next(error);
  }
}

export async function getPublicKeyController(
  req: EnvironmentRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = res.locals.user.id;
    const publicKey = await findPublicKey(userId, req.params.id);
    if (!publicKey) {
      throw new HttpError(req, res, 404, "Environment not found");
    }
    httpResponse(req, res, 200, "OK", { publicKey });
  } catch (error) {
    next(error);
  }
}

export async function updateEnvironmentController(
  req: EnvironmentRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const name = readName(req, res);
    const userId = res.locals.user.id;
    const environment = await renameEnvironment(userId, req.params.id, name);
    if (!environment) {
      throw new HttpError(req, res, 404, "Environment not found");
    }
    httpResponse(req, res, 200, "Environment updated", environment);
  } catch (error) {
    next(error);
  }
}

export async function deleteEnvironmentController(
  req: EnvironmentRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = res.locals.user.id;
    const environment = await removeEnvironment(userId, req.params.id);
    if (!environment) {
      throw new HttpError(req, res, 404, "Environment not found");
    }
    httpResponse(req, res, 200, "Environment deleted");
  } catch (error) {
    next(error);
  }
}
