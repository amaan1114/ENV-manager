import type { ErrorRequestHandler } from "express";
import { HttpError } from "../utils/httpError.js";

// Express only treats this as an error handler if it takes four arguments.
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const isHttpError = err instanceof HttpError;
  const statusCode = isHttpError ? err.statusCode : 500;
  const response = {
    success: false,
    message: isHttpError ? err.message : "Internal server error",
    data: isHttpError ? (err.data ?? null) : null,
  };

  console.error(`${req.method} ${req.baseUrl}${req.path}`, statusCode, response);
  // The client only gets a generic message, so log the real error here.
  if (!isHttpError) console.error(err);

  res.status(statusCode).json(response);
};
