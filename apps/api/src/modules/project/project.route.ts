import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createProjectController,
  deleteProjectController,
  getProjectController,
  listProjectsController,
  updateProjectController,
} from "./project.controller.js";

export const projectRouter: Router = Router();

// Every project route needs a signed-in user.
projectRouter.use(requireAuth);

projectRouter.post("/", createProjectController);
projectRouter.get("/", listProjectsController);
projectRouter.get("/:id", getProjectController);
projectRouter.patch("/:id", updateProjectController);
projectRouter.delete("/:id", deleteProjectController);
