import { Router } from "express";
import { httpResponse } from "../../utils/httpResponse.js";

export const healthRouter: Router = Router();

healthRouter.get("/", (req, res) => {
  httpResponse(req, res, 200, "OK", { status: "ok" });
});
