# Career Q&A

A React résumé with a chat interface. Visitors can browse experience and projects directly or ask questions about them. An Express server sends the conversation and a curated career summary to Gemini.

## How a question travels

1. The [React client](client/src/App.jsx) posts a message history to `/api/chat`.
2. The [Vite proxy](client/vite.config.js) forwards the request to Express on port 3003.
3. The [server](server/server.js) checks that the history is an array, keeps the latest 20 messages and maps them to Gemini's conversation format.

The résumé is the reference for factual details. Generated answers can be inaccurate.

## Run locally

Use Node.js 22 and npm. Run `npm install` at the repository root. For chat, set these environment variables in the server environment before starting development.

| Variable | Value |
| --- | --- |
| `PORT` | `3003` to match the Vite proxy. The server otherwise defaults to 3001. |
| `GEMINI_API_KEY` | A server-side Google Gemini API key. Keep it out of version control. |
| `GEMINI_MODEL` | A model ID available to your account that supports `generateContent`. |

Start both processes with `npm run dev:all`. Open the local URL printed by Vite. Check the API separately at [localhost:3003/health](http://localhost:3003/health).

To view the résumé without making model requests, run `npm run dev` and use the résumé view. Use `npm run build` to build the client.

## Privacy

Chat requests send conversation content to Google. Avoid entering sensitive information. If adapting this project, replace the résumé and server prompt with information intended for public use.
