# Agentic Customer Support Intelligence Platform

> AI-powered ticket triage, sentiment analysis, and resolution suggestions with a full Human-in-the-Loop feedback workflow.

---

## 🚀 Quick Start

```bash
# 1. Start the backend (Terminal 1)
cd server && npm install && npm run dev

# 2. Start the frontend (Terminal 2)  
cd client && npm install && npm run dev

# Open: http://localhost:5173
```

---

## 📋 Features

- **50 realistic mock support tickets** across billing, technical, account, product, and general categories
- **AI analysis per ticket**: category, priority score (1–5), sentiment, confidence (0–1), and suggested resolution
- **Colour-coded priority badges**: 🔴 Critical / 🟠 High / 🟡 Medium / 🟢 Low
- **Human-in-the-Loop**: Accept, Reject, or Modify every AI recommendation
- **Feedback logging** to `feedback.json` — simulating RLHF data collection
- **Model Learning Indicator** — appears when feedback has been logged
- **Status bar** showing reviewed vs pending ticket counts with animated progress ring
- **Search + filter** by priority, status, and category
- **Dark glassmorphism UI** with smooth animations

---

## 🏗️ Architecture

```
server/   Node.js + Express API
client/   Vite + React 18 dashboard
PRD.md              Product Requirements Document
DEPLOYMENT.md       Setup and deployment guide
RETROSPECTIVE.md    Design decisions and trade-offs
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [PRD.md](./PRD.md) | Full product requirements, personas, KPIs, MoSCoW backlog |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Step-by-step setup and deployment instructions |
| [RETROSPECTIVE.md](./RETROSPECTIVE.md) | Design decisions and retrospective |

---

## 🤖 API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/tickets` | GET | All tickets with AI status |
| `/api/tickets/:id/analyse` | POST | Trigger AI analysis |
| `/api/tickets/:id/feedback` | POST | Log human override |
| `/api/tickets/feedback/stats` | GET | Feedback summary |
