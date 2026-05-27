import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 3000,
  mistralApiKey: process.env.MISTRAL_API_KEY,
};