import express, { type Express } from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { healthRouter } from "./modules/health/health.routes.js";

export const app: Express = express();

app.disable("x-powered-by");
app.use(express.json());

app.use("/health", healthRouter);

app.use(errorHandler);
