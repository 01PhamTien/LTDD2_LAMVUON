import "dotenv/config";
import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import { startMqtt } from "./services/mqtt.service.js";

const server = createServer(app);
await connectDatabase();
startMqtt();

server.listen(env.port, () => {
  console.log("[API] Smart Farm Backend dang chay tai http://localhost:" + env.port + "/api/v1");
});

function shutdown(signal) {
  console.log("[Server] Nhan " + signal + ", dang dong...");
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
