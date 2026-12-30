import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createMachineController,
  deleteMachineController,
  getMachineController,
  listMachinesController,
  machineAuthController,
} from "./machine.controller.js";

export const machineRouter: Router = Router();

// Machines sign in with their own credentials, so this comes before requireAuth.
machineRouter.post("/token", machineAuthController);

// Every route below needs a signed-in user.
machineRouter.use(requireAuth);

machineRouter.post("/", createMachineController);
machineRouter.get("/", listMachinesController);
machineRouter.get("/:id", getMachineController);
machineRouter.delete("/:id", deleteMachineController);
