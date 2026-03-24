import { Router } from "express";
import mongoose from "mongoose";
import os from "os";

const router = Router();

// GET /api/status — health-check endpoint
router.get("/", (req, res) => {
  const dbState = ["disconnected", "connected", "connecting", "disconnecting"];

  res.json({
    status: "ok",
    app: "homework-68",
    version: process.env.npm_package_version || "1.0.0",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    environment: process.env.NODE_ENV || "development",
    database: {
      status: dbState[mongoose.connection.readyState] ?? "unknown",
      host: mongoose.connection.host || null,
    },
    system: {
      platform: os.platform(),
      hostname: os.hostname(),
      nodeVersion: process.version,
      memoryUsageMB: Math.round(process.memoryUsage().rss / 1024 / 1024),
    },
  });
});

export default router;
