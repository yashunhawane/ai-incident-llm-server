import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import summarizeRoutes from "./routes/summarize.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: [
      "https://ai-incident-frontend.vercel.app",
      "http://localhost:3000",
    ],
   
  })
);

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/api", summarizeRoutes);

app.use(errorMiddleware);

export default app;