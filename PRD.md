# Product Requirements Document (PRD)
# Agentic Customer Support Intelligence Platform

**Version:** 1.0  
**Date:** 2026-04-07  
**Author:** Vaibhav  
**Status:** Final  

---

## 1. Problem Statement

Customer support teams are overwhelmed with high ticket volumes, inconsistent categorisation, and slow resolution times. Manual triage is error-prone—tickets are misprioritised, sentiment is missed, and resolution quality varies by agent experience.

**This platform solves the problem by deploying an AI agent that automatically:**
- Categorises incoming tickets by type (billing, technical, account, etc.)
- Assigns a priority score (1–5) based on urgency signals
- Detects customer sentiment (positive / neutral / negative)
- Generates contextual resolution suggestions

Critically, the system preserves **human oversight** through a Human-in-the-Loop (HITL) workflow—agents can accept, reject, or modify every AI recommendation, and all feedback is logged to simulate continuous model improvement.

---

## 2. User Personas

### 2.1 Support Agent — "Sarah"
| Attribute | Detail |
|---|---|
| **Role** | Frontline support agent handling 40–60 tickets/day |
| **Goals** | Resolve tickets faster with AI assistance; maintain quality |
| **Pain Points** | Repetitive categorisation; unclear priority; writing resolutions from scratch |
| **Needs from Platform** | Quick AI suggestions she can accept or tweak; confidence scores so she knows when to trust vs override |

### 2.2 Team Lead — "Marcus"
| Attribute | Detail |
|---|---|
| **Role** | Manages a team of 8 agents; monitors queue health |
| **Goals** | Ensure SLA compliance; identify bottlenecks; track AI adoption |
| **Pain Points** | No visibility into AI accuracy; can't tell which agents override vs blindly accept |
| **Needs from Platform** | Status bar showing AI-reviewed vs pending; feedback/override logs; aggregate metrics |

### 2.3 Product Manager — "Priya"
| Attribute | Detail |
|---|---|
| **Role** | Owns the support product roadmap |
| **Goals** | Demonstrate ROI of AI integration; identify top issue categories |
| **Pain Points** | No data on AI effectiveness; can't justify scaling the AI investment |
| **Needs from Platform** | KPI dashboard; sentiment trends; category distribution; model learning metrics |

---

## 3. Functional Requirements

### 3.1 Ticket Ingestion & Display
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | System generates 50 mock support tickets on startup | Must |
| FR-02 | Each ticket has: id, title, description, customer_name, created_at, status, category, priority | Must |
| FR-03 | Dashboard displays all tickets in a scrollable list view | Must |
| FR-04 | Tickets show colour-coded priority badges (critical=red, high=orange, medium=yellow, low=green) | Must |
| FR-05 | Users can search tickets by title or customer name | Should |
| FR-06 | Users can filter tickets by status, category, and priority | Should |

### 3.2 AI Analysis
| ID | Requirement | Priority |
|---|---|---|
| FR-07 | Clicking a ticket triggers AI analysis via `/api/tickets/:id/analyse` | Must |
| FR-08 | AI returns: category, priority_score (1–5), sentiment, confidence (0–1), suggested_resolution | Must |
| FR-09 | Analysis results display in a dedicated panel with visual indicators | Must |
| FR-10 | Loading state shown during AI processing (skeleton/spinner) | Must |
| FR-11 | Confidence score displayed as a visual meter/bar | Should |
| FR-12 | Suggested resolution shown with typewriter animation | Could |

### 3.3 Human-in-the-Loop
| ID | Requirement | Priority |
|---|---|---|
| FR-13 | "Accept" button marks AI recommendation as approved | Must |
| FR-14 | "Reject" button marks AI recommendation as rejected | Must |
| FR-15 | "Modify" button opens modal to edit AI recommendation fields | Must |
| FR-16 | All overrides logged to `feedback.json` with timestamp, original AI output, and human changes | Must |
| FR-17 | "Model Learning" indicator appears when feedback has been logged | Must |
| FR-18 | Feedback log includes action type (accepted/rejected/modified) | Must |

### 3.4 Status & Metrics
| ID | Requirement | Priority |
|---|---|---|
| FR-19 | Status bar shows count of AI-reviewed vs pending tickets | Must |
| FR-20 | Visual progress indicator (ring/bar) for review completion | Should |
| FR-21 | Feedback stats endpoint returns override counts and breakdown | Should |

---

## 4. Non-Functional Requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-01 | **Performance** — Dashboard loads all 50 tickets in < 1 second | < 1s |
| NFR-02 | **Performance** — AI analysis returns within 2 seconds (mock mode) | < 2s |
| NFR-03 | **Accessibility** — All interactive elements keyboard-navigable | WCAG 2.1 AA |
| NFR-04 | **Responsiveness** — Dashboard usable on 1024px+ screens | Desktop-first |
| NFR-05 | **Reliability** — Server handles concurrent analysis requests | 10 concurrent |
| NFR-06 | **Data Persistence** — Feedback survives server restarts (file-based) | JSON file |
| NFR-07 | **Security** — API keys stored in .env, never committed | .gitignore |
| NFR-08 | **Code Quality** — Clean, modular architecture with clear separation | Modular |

---

## 5. Success Metrics (KPIs)

| KPI | Description | Target |
|---|---|---|
| **AI Coverage Rate** | % of tickets that have been AI-analysed | 100% (all 50) |
| **Override Rate** | % of AI recommendations modified or rejected by humans | Track (no target) |
| **Acceptance Rate** | % of AI recommendations accepted without changes | > 70% |
| **Time to Resolution** | Simulated reduction in triage time vs manual | 60% faster |
| **Feedback Volume** | Total human feedback entries logged | Track all |
| **Confidence Calibration** | Average confidence score on accepted vs rejected recommendations | Higher on accepted |

---

## 6. Prioritised Feature Backlog (MoSCoW)

### Must Have (MVP)
1. Mock ticket data generator (50 tickets)
2. REST API: `GET /api/tickets`
3. REST API: `POST /api/tickets/:id/analyse`
4. AI analysis engine (mock mode, no API key needed)
5. Ticket list view with priority colour coding
6. Ticket detail panel with AI analysis display
7. Accept / Reject / Modify AI recommendations
8. Feedback logging to `feedback.json`
9. Status bar (AI-reviewed vs pending count)
10. Model Learning indicator

### Should Have
11. Search tickets by title/customer name
12. Filter by status, category, priority
13. Confidence score visual meter
14. Animated progress ring in status bar
15. Feedback stats API endpoint
16. Responsive layout for various desktop sizes

### Could Have
17. Typewriter animation for suggested resolutions
18. Ticket sentiment trend chart
19. Category distribution pie chart
20. Dark/light theme toggle
21. Export feedback log as CSV

### Won't Have (This Release)
22. Real AI model integration (Gemini/OpenAI) — prepared but not default
23. User authentication & roles
24. Real-time ticket streaming (WebSocket)
25. Model retraining pipeline
26. Email/Slack notification integrations

---

## 7. Technical Architecture Summary

| Layer | Technology |
|---|---|
| **Frontend** | Vite + React 18, Vanilla CSS (dark glassmorphism) |
| **Backend** | Node.js 20+, Express 4 |
| **AI Engine** | Mock analysis service (Gemini-ready) |
| **Data Store** | In-memory (tickets), File-based (feedback.json) |
| **API Protocol** | REST (JSON) |
| **Dev Tooling** | Concurrently, nodemon, Vite HMR |

---

*End of PRD*
