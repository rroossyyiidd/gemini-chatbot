# Gemini Chatbot (simple)

A minimal example chat app that forwards user messages to the Google Gemini (GenAI) API and returns the model response.

This project contains a small Express server (`index.js`) that exposes a single POST endpoint (`/api/chat`) and a tiny frontend served from `public/` that provides a chat UI (`public/index.html`, `public/script.js`). The server uses the `@google/genai` client to call the Gemini model.

## Features
- Minimal chat UI (vanilla HTML/CSS/JS)
- Express server proxying requests to the Gemini API
- Defensive client- and server-side checks to reduce runtime errors

## Prerequisites
- Node.js 18+ (or current LTS) with npm
- A valid Gemini API key (set in environment variable `GEMINI_API_KEY`)

## Files of interest
- `index.js` — Express server and API wrapper
- `public/index.html` — frontend markup
- `public/script.js` — frontend behavior and fetch to `/api/chat`
- `public/style.css` — frontend styles
- `package.json` — project metadata and dependencies

## Setup

1. Install dependencies

```bash
npm install
```

2. Provide your Gemini API key. Create a `.env` file in the project root and add:

```env
GEMINI_API_KEY=sk-....
# optionally change server PORT
PORT=3000
```

Notes:
- The server prints a startup warning if `GEMINI_API_KEY` is not set. The app will still run but calls to the Gemini API will fail.
- The model used is hard-coded to `gemini-2.5-flash` in `index.js`. Change the `GEMINI_MODEL` constant if you need a different model.

## Running the app (development)

```bash
node index.js
```

Then open your browser at `http://localhost:3000` and use the chat UI.

## API contract

POST /api/chat
- Request JSON body:

```json
{
	"messages": [
		{ "role": "user", "content": "Hello" }
	]
}
```

- Response JSON:

```json
{
	"result": "<string response from Gemini or JSON fallback>"
}
```

Notes:
- The frontend (`public/script.js`) expects `result` to be a string and will display it as the bot reply.

## CORS and local development

The server includes a development-friendly CORS configuration that allows requests from `http://localhost:*` and `http://127.0.0.1:*` (and requests with no origin like curl). If you need to open this to other origins, adjust `corsOptions` in `index.js`.

## Troubleshooting
- If the server responds with `500 Internal server error`, check the server console for errors from the Gemini client.
- If requests fail with a message about the API key, ensure `GEMINI_API_KEY` is present in `.env` and restart the server.
- To debug the server start, run `node index.js` and watch console output for the startup warning or errors.

## Security
- Do not commit your `.env` file or API keys to version control.
- This example is intended for local development and learning. For production use, add proper rate-limiting, auth, input validation, and secret management.

## Possible improvements (non-breaking)
- Make `GEMINI_MODEL` configurable via environment variable.
- Add tests for the `extractText` helper and the `/api/chat` endpoint.
- Add a small build script and a proper start script in `package.json`.

## License
MIT-style (no license file included)

---

If you want, I can: add a `start` script to `package.json`, run the server and perform a smoke test, or make the model configurable via env—tell me which and I'll proceed.
