import type { ErrorRequestHandler } from "express";
import { HttpError } from "../utils/httpError.js";

// Express only treats this as an error handler if it takes four arguments.
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const isHttpError = err instanceof HttpError;
  // Postgres code for a badly formed ID: nothing can match it, so it's a 404.
  const isBadId = err.cause?.code === "22P02";
  const statusCode = isHttpError ? err.statusCode : isBadId ? 404 : 500;
  const response = {
    success: false,
    message: isHttpError
      ? err.message
      : isBadId
        ? "Not found"
        : "Internal server error",
    data: isHttpError ? (err.data ?? null) : null,
  };

  console.error(`${req.method} ${req.baseUrl}${req.path}`, statusCode, response);
  // The client only gets a generic message, so log the real error here.
  if (statusCode === 500) console.error(err);

  res.status(statusCode).json(response);
};
