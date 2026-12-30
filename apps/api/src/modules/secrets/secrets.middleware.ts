import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { HttpError } from "../../utils/httpError.js";

// Checks the machine's token from the "Authorization: Bearer <token>" header.
// It sets res.locals.environmentId.
export function machineAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
    if (scheme !== "Bearer" || !token) {
      throw new HttpError(req, res, 401, "Machine token is required");
    }

    const payload = jwt.verify(token, env.machineJwtSecret, {
      algorithms: ["HS256"],
    }) as { environmentId: string };

    res.locals.environmentId = payload.environmentId;
    next();
  } catch (error) {
    next(
      error instanceof jwt.JsonWebTokenError
        ? new HttpError(req, res, 401, "Invalid or expired token")
        : error,
    );
  }
}
