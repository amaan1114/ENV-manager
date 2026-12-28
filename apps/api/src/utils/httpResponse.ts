import type { Request, Response } from "express";

export function httpResponse(
  req: Request,
  res: Response,
  statusCode: number,
  message: string,
  data: unknown = null,
) {
  console.info(`${req.method} ${req.baseUrl}${req.path} ${statusCode} - ${message}`);
  res.status(statusCode).json({ success: statusCode < 400, message, data });
}
