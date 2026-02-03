import express from "express";
import cors from "cors";
import resumeRoutes from "./routes/ResumeRoutes.js";
import { errorHandler } from "./middlewares/ErrorMiddleware.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/resume", resumeRoutes);

app.use(errorHandler);

export default app;
