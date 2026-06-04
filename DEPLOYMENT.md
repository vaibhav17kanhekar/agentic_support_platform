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

## Production Deployment (Render + Vercel)

### Backend → Render

1. Go to [render.com](https://render.com) and create a **New Web Service**
2. Connect your GitHub repo: `vaibhav17kanhekar/agentic_support_platform`
3. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `CLIENT_URL` = your Vercel frontend URL (e.g. `https://your-app.vercel.app`)
     - `PORT` = `3001` (Render auto-assigns, but good to have)
4. Deploy — note the URL (e.g. `https://agentic-support-platform-4g0q.onrender.com`)

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) and create a **New Project**
2. Import from GitHub: `vaibhav17kanhekar/agentic_support_platform`
3. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL` = `https://agentic-support-platform-4g0q.onrender.com/api`
4. Deploy — your live URL is ready to share!

> **Note:** The `.env.production` file in `client/` provides a default `VITE_API_URL`.
> Vercel env vars (if set) will override it.

### After Deployment: Update CORS

Once you have your Vercel URL, update the `CLIENT_URL` environment variable on Render:
```
CLIENT_URL=https://your-app.vercel.app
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
├── server/          # Node.js Express API (deploy to Render)
│   └── src/
│       ├── data/    # Ticket generator + feedback.json
│       ├── services/# AI analysis engine
│       └── routes/  # Express route handlers
├── client/          # Vite + React dashboard (deploy to Vercel)
│   ├── .env.production  # Production API URL
│   ├── vercel.json      # Vercel config
│   └── src/
│       ├── components/  # UI components
│       ├── hooks/       # Custom React hooks
│       └── services/    # Axios API client
├── PRD.md
├── RETROSPECTIVE.md
└── DEPLOYMENT.md
```

