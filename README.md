# AiCodeReviewer

An AI-powered code review tool. Paste your code into the editor, click **Review**, and get a structured review from Google Gemini that covers bugs, time and space complexity, edge cases and an optimized solution.

## Features

- **Code editor** with syntax highlighting (Prism.js)
- **One-click AI review** powered by Google Gemini (`gemini-2.5-flash`)
- **Structured feedback** in a consistent format:
  - 🔍 **Analysis**: what the code does
  - ⏱️ **Original complexity**: time and space
  - ❌ **Problems and limitations**: bugs, inefficiencies, missed edge cases
  - ⚡ **Optimized approach**: an improved version of the code
  - ⏱️ **Optimized complexity**: time and space
  - 🆚 **Comparison**: why the new approach is better
- **Markdown rendering** of the review, with highlighted code blocks

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 19, Vite, react-simple-code-editor, Prism.js, react-markdown, rehype-highlight, Axios |
| Backend  | Node.js, Express 5, CORS, dotenv |
| AI       | Google Gemini API (`@google/genai`) |

## Project Structure

```
AiCodeReviewer/
├── Backend/
│   ├── server.js                      # Starts the Express server on port 3000
│   └── src/
│       ├── app.js                     # Express app, middleware, routes
│       ├── routes/ai.routes.js        # POST /ai/get-review
│       ├── controllers/ai.controller.js  # Validates the request, calls the AI service
│       └── services/ai.services.js    # Gemini client and the reviewer system prompt
└── Frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx                    # Editor, Review button, review panel
        ├── App.css
        └── main.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the repository

```bash
git clone https://github.com/jyot-patel006/AiCodeReviewer.git
cd AiCodeReviewer
```

### 2. Set up the backend

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder:

```env
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

Start the server:

```bash
node server.js
```

The API runs at `http://localhost:3000`.

### 3. Set up the frontend

In a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## API Reference

### `POST /ai/get-review`

Sends code to Gemini and returns the review as Markdown text.

**Request body**

```json
{
  "code": "function sum() { return a + b }"
}
```

**Responses**

| Status | Body |
|--------|------|
| `200`  | Review as Markdown text |
| `400`  | `code is required` |

**Example**

```bash
curl -X POST http://localhost:3000/ai/get-review \
  -H "Content-Type: application/json" \
  -d '{"code": "function sum() { return a + b }"}'
```

## How It Works

1. You write or paste code in the editor on the left.
2. Clicking **Review** sends the code to `POST /ai/get-review`.
3. The backend sends the code to Gemini along with a system prompt that tells the model to act as a code reviewer and follow the output format above.
4. The review comes back as Markdown and appears on the right with syntax-highlighted code blocks.

## Frontend Scripts

| Command           | Description |
|-------------------|-------------|
| `npm run dev`     | Start the dev server |
| `npm run build`   | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint |

## Known Limitations

- The frontend calls `http://localhost:3000` directly, so the backend URL is hard-coded for local development.
- The editor's syntax highlighting is set to JavaScript, although the AI can review code in any language.
- The backend has no error handling for failed Gemini requests or rate limits yet.

## Author

**Jyot Patel**: [@jyot-patel006](https://github.com/jyot-patel006)
