# Deployment Instructions
# Agentic Customer Support Intelligence Platform

## Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher

Verify with:
```
node --version
npm --version
```

---

## Local Development Setup

### 1. Clone / Open the project

```
cd "d:\Project\Agentic Support Platfrom"
```

### 2. Install Backend Dependencies

```
cd server
npm install
```

### 3. Install Frontend Dependencies

```
cd ../client
npm install
```

### 4. Start the Backend

Open a terminal in `/server`:

```
npm run dev
```

The API server starts at: **http://localhost:3001**

Verify it's running:
```
curl http://localhost:3001/api/health
```

### 5. Start the Frontend

Open a **second** terminal in `/client`:

```
npm run dev
```

The dashboard opens at: **http://localhost:5173**

---

## Environment Variables (Optional — for Real AI)

To use a live AI model instead of the built-in mock, create `/server/.env`:

```env
# Choose one:
GEMINI_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here

PORT=3001
```

The AI service falls back to mock mode if no key is set.

---

## Running Both Servers Together

Install `concurrently` from root and add a root `package.json` script:

```bash
npm install -g concurrently
concurrently "cd server && npm run dev" "cd client && npm run dev"
```

---

## Production Build

### Build the frontend:
```
cd client
npm run build
```

Output goes to `/client/dist/`.

### Serve statically with Express (update `server/src/index.js`):
```js
import { join } from 'path'
app.use(express.static(join(__dirname, '../../client/dist')))
app.get('*', (req, res) => res.sendFile(join(__dirname, '../../client/dist/index.html')))
```

---

## API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tickets` | All 50 tickets with AI status |
| POST | `/api/tickets/:id/analyse` | Trigger AI analysis |
| POST | `/api/tickets/:id/feedback` | Log human override |
| GET | `/api/tickets/feedback/stats` | Feedback summary |

---

## Project Structure

```
Agentic Support Platform/
├── server/          # Node.js Express API
│   └── src/
│       ├── data/    # Ticket generator + feedback.json
│       ├── services/# AI analysis engine
│       └── routes/  # Express route handlers
├── client/          # Vite + React dashboard
│   └── src/
│       ├── components/  # UI components
│       ├── hooks/       # Custom React hooks
│       └── services/    # Axios API client
├── PRD.md
├── RETROSPECTIVE.md
└── DEPLOYMENT.md
```
