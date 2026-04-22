# learn-app

A learning project exploring a full-stack JavaScript setup with React, Express, and WebSockets.

## What this project does

- **React + TypeScript frontend** (Vite, port 5173)
  - `Wellcome` component: fetches a greeting from the Express REST API on load
  - `WebSocketDemo` component: opens a WebSocket connection to the server and displays:
    - A welcome message on connect
    - A live server timestamp pushed every 5 seconds
    - An echo of any message sent from the browser

- **Express backend** (port 3000)
  - `GET /api` — returns a JSON greeting

- **WebSocket server** (port 8080)
  - Runs alongside Express, defined in `websockets.js`
  - Sends a welcome message on connect
  - Pushes current server time every 5 seconds
  - Echoes any message received from the client back with `"Echo: "` prefix

## Project structure

src/
components/
Wellcome.tsx # Fetches from REST API
WebSocketDemo.tsx # WebSocket client UI
App.tsx
server.js # Express server entrypoint
websockets.js # WebSocket server module


## Prerequisites

```bash
npm install
```

run server
```
npm run devStart
```

run frontend
```
npm run dev
```

Starts the React app at http://localhost:5173. The /api route is proxied to the Express server automatically.