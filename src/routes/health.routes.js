import express from "express";

import { errorMiddleware } from "../middleware/error.middleware.js";

const router = express.Router();


router.use(errorMiddleware);

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

export default router;