import { Router } from "express";
import {
  callbackController,
  loginController,
  logoutController,
  meController,
} from "./auth.controller.js";
import { requireAuth } from "./auth.middleware.js";

export const authRouter: Router = Router();

authRouter.get("/login", loginController);
authRouter.get("/callback", callbackController);
authRouter.get("/me", requireAuth, meController);
authRouter.post("/logout", logoutController);
