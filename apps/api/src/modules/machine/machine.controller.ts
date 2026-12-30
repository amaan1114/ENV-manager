import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import {
  authenticateMachine,
  createMachine,
  findMachine,
  listMachines,
  removeMachine,
} from "./machine.service.js";

type MachineRequest = Request<{ id: string }>;

export async function machineAuthController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { clientId, clientSecret } = req.body ?? {};
    if (typeof clientId !== "string" || typeof clientSecret !== "string") {
      throw new HttpError(
        req,
        res,
        400,
        "clientId and clientSecret are required",
      );
    }
    const result = await authenticateMachine(clientId, clientSecret);
    if (!result) {
      throw new HttpError(req, res, 401, "Invalid client credentials");
    }
    httpResponse(req, res, 200, "Authenticated", result);
  } catch (error) {
    next(error);
  }
}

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
