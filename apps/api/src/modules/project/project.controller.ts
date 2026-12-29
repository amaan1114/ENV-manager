import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../../utils/httpError.js";
import { httpResponse } from "../../utils/httpResponse.js";
import {
  createProject,
  findProject,
  listProjects,
  removeProject,
  renameProject,
} from "./project.service.js";

type ProjectRequest = Request<{ id: string }>;

function readName(req: Request, res: Response) {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim()) {
    throw new HttpError(req, res, 400, "Project name is required");
  }
  return name.trim();
}

export async function createProjectController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const project = await createProject(res.locals.user.id, readName(req, res));
    httpResponse(req, res, 201, "Project created", project);
  } catch (error) {
    next(error);
  }
}

export async function listProjectsController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const projects = await listProjects(res.locals.user.id);
    httpResponse(req, res, 200, "OK", projects);
  } catch (error) {
    next(error);
  }
}

export async function getProjectController(
  req: ProjectRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const project = await findProject(res.locals.user.id, req.params.id);
    if (!project) throw new HttpError(req, res, 404, "Project not found");
    httpResponse(req, res, 200, "OK", project);
  } catch (error) {
    next(error);
  }
}

export async function updateProjectController(
  req: ProjectRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const name = readName(req, res);
    const project = await renameProject(
      res.locals.user.id,
      req.params.id,
      name,
    );
    if (!project) throw new HttpError(req, res, 404, "Project not found");
    httpResponse(req, res, 200, "Project updated", project);
  } catch (error) {
    next(error);
  }
}

export async function deleteProjectController(
  req: ProjectRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const project = await removeProject(res.locals.user.id, req.params.id);
    if (!project) throw new HttpError(req, res, 404, "Project not found");
    httpResponse(req, res, 200, "Project deleted");
  } catch (error) {
    next(error);
  }
}
