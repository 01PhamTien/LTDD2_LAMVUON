import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import farmRoutes from "./routes/farm.routes.js";
import deviceRoutes from "./routes/device.routes.js";
import alertRoutes from "./routes/alert.routes.js";
import telemetryRoutes from "./routes/telemetry.routes.js";

const app = express();

// API polling from the mobile app must return JSON consistently.
// Disable conditional ETag responses so clients do not receive body-less 304 responses.
app.disable("etag");
app.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: "64kb" }));
if (env.nodeEnv !== "test") app.use(morgan("dev"));

const prefix = "/api/v1";
app.use(prefix + "/health", healthRoutes);
app.use(prefix + "/farms", farmRoutes);
app.use(prefix + "/devices", deviceRoutes);
app.use(prefix + "/alerts", alertRoutes);
app.use(prefix + "/telemetry", telemetryRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Khong tim thay API." });
});

app.use((error, _req, res, _next) => {
  const status = Number(error.status) || 500;
  res.status(status).json({
    success: false,
    message: error.message || "Loi he thong.",
    ...(error.details ? { details: error.details } : {})
  });
});

export default app;
