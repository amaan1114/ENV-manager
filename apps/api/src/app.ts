import cookieParser from "cookie-parser";
import express, { type Express } from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { authRouter } from "./modules/auth/auth.route.js";
import { environmentRouter } from "./modules/environment/environment.route.js";
import { healthRouter } from "./modules/health/health.routes.js";
import { machineRouter } from "./modules/machine/machine.route.js";
import { projectRouter } from "./modules/project/project.route.js";
import { secretsRouter } from "./modules/secrets/secrets.route.js";

export const app: Express = express();

app.disable("x-powered-by");
app.use(express.json());
app.use(cookieParser());

app.use("/health", healthRouter);
app.use("/auth", authRouter);
app.use("/projects", projectRouter);
app.use("/environments", environmentRouter);
app.use("/secrets", secretsRouter);
app.use("/machines", machineRouter);

app.use(errorHandler);
