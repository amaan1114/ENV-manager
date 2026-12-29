import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import {
  createMachine,
  findMachine,
  listMachines,
  removeMachine,
} from "./machine.service.js";

type MachineRequest = Request<{ id: string }>;

export async function createMachineController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { name, environmentId } = req.body ?? {};
    if (typeof name !== "string" || !name.trim()) {
      throw new HttpError(req, res, 400, "Machine name is required");
    }
    if (typeof environmentId !== "string") {
      throw new HttpError(req, res, 400, "environmentId is required");
    }

    const userId = res.locals.user.id;
    const machine = await createMachine(userId, environmentId, name.trim());
    if (!machine) throw new HttpError(req, res, 404, "Environment not found");
    httpResponse(req, res, 201, "Machine created", machine);
  } catch (error) {
    next(error);
  }
}

export async function listMachinesController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const machines = await listMachines(res.locals.user.id);
    httpResponse(req, res, 200, "OK", machines);
  } catch (error) {
    next(error);
  }
}

export async function getMachineController(
  req: MachineRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const machine = await findMachine(res.locals.user.id, req.params.id);
    if (!machine) throw new HttpError(req, res, 404, "Machine not found");
    httpResponse(req, res, 200, "OK", machine);
  } catch (error) {
    next(error);
  }
}

export async function deleteMachineController(
  req: MachineRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const machine = await removeMachine(res.locals.user.id, req.params.id);
    if (!machine) throw new HttpError(req, res, 404, "Machine not found");
    httpResponse(req, res, 200, "Machine deleted");
  } catch (error) {
    next(error);
  }
}
