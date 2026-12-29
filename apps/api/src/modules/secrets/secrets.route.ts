import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createSecretController,
  deleteSecretController,
  getSecretController,
  listSecretsController,
  updateSecretController,
} from "./secrets.controller.js";

export const secretsRouter: Router = Router();

// Every secret route needs a signed-in user.
secretsRouter.use(requireAuth);

secretsRouter.post("/", createSecretController);
secretsRouter.get("/", listSecretsController);
secretsRouter.get("/:id", getSecretController);
secretsRouter.patch("/:id", updateSecretController);
secretsRouter.delete("/:id", deleteSecretController);
