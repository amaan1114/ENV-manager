import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createEnvironmentController,
  deleteEnvironmentController,
  getEnvironmentController,
  getPublicKeyController,
  listEnvironmentsController,
  updateEnvironmentController,
} from "./environment.controller.js";

export const environmentRouter: Router = Router();

// Every environment route needs a signed-in user.
environmentRouter.use(requireAuth);

environmentRouter.post("/", createEnvironmentController);
environmentRouter.get("/", listEnvironmentsController);
environmentRouter.get("/:id", getEnvironmentController);
environmentRouter.get("/:id/public-key", getPublicKeyController);
environmentRouter.patch("/:id", updateEnvironmentController);
environmentRouter.delete("/:id", deleteEnvironmentController);
