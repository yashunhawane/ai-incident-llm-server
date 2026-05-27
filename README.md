# LLM Server

Express API server for summarizing developer-reported issues from a text description and an attached image. The server uses LangChain with Mistral AI to analyze the issue details and return a concise engineering-focused summary.

## Features

- Health check endpoint
- Issue summarization endpoint
- Image upload support with `multer`
- In-memory upload handling
- 5 MB upload size limit
- Environment-based configuration with `dotenv`
- Centralized error response middleware

## Tech Stack

- Node.js
- Express
- LangChain
- Mistral AI
- Multer
- CORS
- Dotenv

## Project Structure

```text
src/
  app.js                         Express app setup and route mounting
  server.js                      Server entry point
  config/
    env.js                       Environment variable configuration
  controllers/
    summarize.controller.js      Handles summarize requests
  middleware/
    error.middleware.js          Central error handler
    upload.middleware.js         Multer upload configuration
  prompts/
    summarize.prompt.js          Prompt builder for issue summaries
  routes/
    health.routes.js             Health check route
    summarize.routes.js          Summarize route
  services/
    llm.service.js               Mistral/LangChain integration
  validators/
    summarize.validator.js       Request body validation
```

## Prerequisites

- Node.js installed
- A Mistral API key

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MISTRAL_API_KEY=your_mistral_api_key_here
```

`PORT` is optional. If it is not provided, the server runs on port `3000`.

## Running the Server

Start the server:

```bash
npm start
```

Run in development mode with nodemon:

```bash
npm run dev
```

## API Endpoints

### Health Check

```http
GET /health
```

Example response:

```json
{
  "success": true,
  "message": "Server is healthy"
}
```

### Summarize Issue

```http
POST /api/summarize
```

Send a `multipart/form-data` request with:

- `description`: required text description of the issue
- `image`: required image file

Example using `curl`:

```bash
curl -X POST http://localhost:3000/api/summarize \
  -F "description=The dashboard chart is not loading after selecting a date range." \
  -F "image=@screenshot.png"
```

Example response:

```json
{
  "success": true,
  "data": {
    "summary": "The dashboard chart fails to load after a date range is selected, indicating an issue in the chart rendering or data-fetching flow visible in the provided screenshot."
  }
}
```

## Validation and Limits

- `description` must be a non-empty string.
- `image` is required.
- Uploaded files are limited to 5 MB.

## Notes

The summarization prompt asks the model to produce a concise technical summary of no more than 120 words, based only on the provided issue description and image.

