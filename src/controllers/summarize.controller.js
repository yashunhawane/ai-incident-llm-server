import { summarizeSchema } from "../validators/summarize.validator.js";
import { summarizeIssue } from "../services/llm.service.js";

export const summarizeController = async (req, res, next) => {
  try {
    const { description } = summarizeSchema.parse(req.body);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const summary = await summarizeIssue({
      imageBuffer: req.file.buffer,
      description,
    });

    return res.status(200).json({
      success: true,
      data: {
        summary,
      },
    });
  } catch (error) {
    next(error);
  }
};