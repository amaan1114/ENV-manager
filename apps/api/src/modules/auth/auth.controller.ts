import type { CookieOptions, Request, Response, NextFunction } from "express";
import { env } from "../../config/env.js";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import { saveUser } from "./auth.repo.js";
import {
  createLoginRequest,
  createLogoutUrl,
  exchangeCode,
  verifyIdToken,
} from "./auth.service.js";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.kael.redirectUri.startsWith("https:"),
};

export function loginController(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { url, state, nonce, verifier } = createLoginRequest();

    res.cookie(
      "login",
      { state, nonce, verifier },
      { ...cookieOptions, maxAge: 10 * 60 * 1000 },
    );
    res.redirect(url);
  } catch (error) {
    next(error);
  }
}

export async function callbackController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { code, state, error } = req.query;
    const saved = req.cookies.login;
    res.clearCookie("login", cookieOptions);

    if (error) throw new HttpError(req, res, 401, `Login failed: ${error}`);
    if (typeof code !== "string" || !saved || state !== saved.state) {
      throw new HttpError(req, res, 400, "Invalid login request");
    }

    const tokens = await exchangeCode(code, saved.verifier);
    const user = await verifyIdToken(tokens.id_token);

    if (user.nonce !== saved.nonce) {
      throw new HttpError(req, res, 401, "Invalid login request");
    }
    if (!user.sub || !user.email || !user.email_verified) {
      throw new HttpError(req, res, 401, "A verified email is required");
    }

    await saveUser(user.sub, user.email);

    const options = { ...cookieOptions, maxAge: tokens.expires_in * 1000 };
    res.cookie("access_token", tokens.access_token, options);
    res.cookie("id_token", tokens.id_token, options);
    res.redirect(`${env.appUrl}/dashboard`);
  } catch (error) {
    next(error);
  }
}

export function meController(req: Request, res: Response, next: NextFunction) {
  try {
    httpResponse(req, res, 200, "OK", res.locals.user);
  } catch (error) {
    next(error);
  }
}

export function logoutController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const idToken = req.cookies.id_token;
    res.clearCookie("access_token", cookieOptions);
    res.clearCookie("id_token", cookieOptions);
    res.redirect(idToken ? createLogoutUrl(idToken) : env.appUrl);
  } catch (error) {
    next(error);
  }
}
