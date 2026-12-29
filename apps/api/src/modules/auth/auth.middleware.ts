import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../../utils/httpError.js";
import { findUserByKaelId } from "./auth.repo.js";
import { verifyAccessToken } from "./auth.service.js";

// Add this to any route that needs a logged-in user. It sets res.locals.user.
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies.access_token;
  const payload = token
    ? await verifyAccessToken(token).catch(() => null)
    : null;
  const user = payload?.sub ? await findUserByKaelId(payload.sub) : null;

  if (!user) throw new HttpError(req, res, 401, "Please log in");

  res.locals.user = user;
  next();
}
