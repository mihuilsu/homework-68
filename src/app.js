import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDB } from "./config/database.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import noteRoutes from "./routes/notes.js";
import statusRoutes from "./routes/status.js";

const app = express();

// ─── Security & Utilities ────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Static Files ─────────────────────────────────────────────────────────────
app.use(express.static("public"));

// ─── Database Connection ──────────────────────────────────────────────────────
await connectDB();

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/status", statusRoutes);
app.use("/api/notes", noteRoutes);

// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

export default app;
