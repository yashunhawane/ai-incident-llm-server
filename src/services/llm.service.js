import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage } from "@langchain/core/messages";

import { env } from "../config/env.js";
import { buildPrompt } from "../prompts/summarize.prompt.js";

const model = new ChatMistralAI({
  apiKey: env.mistralApiKey,
  model: "mistral-large-latest",
  temperature: 0.2,
});

export const summarizeIssue = async ({ imageBuffer, description }) => {
  const base64Image = imageBuffer.toString("base64");

  const message = new HumanMessage({
    content: [
      {
        type: "text",
        text: buildPrompt({ description }),
      },
      {
        type: "image_url",
        image_url: `data:image/png;base64,${base64Image}`,
      },
    ],
  });

  const response = await model.invoke([message]);

  return response.content;
};