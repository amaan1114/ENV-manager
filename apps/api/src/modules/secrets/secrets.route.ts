import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createSecretController,
  deleteSecretController,
  getSecretController,
  listSecretsController,
  machineSecretsController,
  updateSecretController,
} from "./secrets.controller.js";
import { machineAuth } from "./secrets.middleware.js";

export const secretsRouter: Router = Router();

// Machines use their token, so this comes before requireAuth and "/:id".
secretsRouter.get("/machine", machineAuth, machineSecretsController);

// Every route below needs a signed-in user.
secretsRouter.use(requireAuth);

secretsRouter.post("/", createSecretController);
secretsRouter.get("/", listSecretsController);
secretsRouter.get("/:id", getSecretController);
secretsRouter.patch("/:id", updateSecretController);
secretsRouter.delete("/:id", deleteSecretController);
