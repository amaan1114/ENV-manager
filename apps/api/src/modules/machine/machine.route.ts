import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createMachineController,
  deleteMachineController,
  getMachineController,
  listMachinesController,
} from "./machine.controller.js";

export const machineRouter: Router = Router();

// Every machine route needs a signed-in user.
machineRouter.use(requireAuth);

machineRouter.post("/", createMachineController);
machineRouter.get("/", listMachinesController);
machineRouter.get("/:id", getMachineController);
machineRouter.delete("/:id", deleteMachineController);
