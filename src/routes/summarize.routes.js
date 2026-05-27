import express from "express";

import { summarizeController } from "../controllers/summarize.controller.js";
import { upload } from "../middleware/upload.middleware.js";
import { errorMiddleware } from "../middleware/error.middleware.js";

const router = express.Router();


router.use(errorMiddleware);

router.post(
  "/summarize",
  upload.single("image"),
  summarizeController
);

export default router;