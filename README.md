# Beginner GenAI Chatbot

A simple chatbot built with Express and vanilla HTML, CSS, and JavaScript. Express provides a small server-side `/api/chat` route, and the browser code never receives or stores the API key.

## Why this stack?

The project was empty. Express plus plain browser files is a good beginner choice because it has few concepts and files: Node.js runs the server, Express serves the page and API route, and vanilla JavaScript handles the chat UI.

## Prerequisites

- Node.js 18 or newer
- npm
- A Gemini API key from Google AI Studio

## Install and configure

```bash
npm install
copy .env.example .env
```

On macOS/Linux, use `cp .env.example .env` instead of `copy`.

Open `.env` and replace `your_gemini_api_key_here` with your key:

```dotenv
GEMINI_API_KEY=your-real-gemini-key
```

Optionally set `GEMINI_MODEL` (default: `gemini-2.5-flash`) or `PORT` (default: `3000`). Never put the key in `public/` or browser JavaScript.

## Run locally

```bash
npm start
```

Open http://localhost:3000.

For automatic server restarts during development:

```bash
npm run dev
```

## How it works

The browser posts the user's message to `/api/chat`. The Express server reads `GEMINI_API_KEY` from `.env`, calls the Gemini API, and returns only the generated reply (or an error) to the browser.
