import type { Request, Response } from "express";

export class HttpError extends Error {
  constructor(
    public req: Request,
    public res: Response,
    public statusCode: number,
    message: string,
    public data?: unknown,
  ) {
    super(message);
  }
}
