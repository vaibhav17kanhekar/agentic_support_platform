# Design Retrospective
# Agentic Customer Support Intelligence Platform

**Build Date:** 2026-04-07  
**Build Duration:** ~4 hours  
**Stack:** Node.js / Express · React 18 / Vite · Vanilla CSS

---

## 1. Key Design Decisions

### 1.1 Mock AI Over Live API
**Decision:** Built a sophisticated rule-based mock AI engine rather than requiring a live API key.

**Rationale:** Portfolio projects must be runnable by any evaluator without setup friction. The mock engine simulates realistic latency (300–800ms), uses keyword-signal detection for categorisation, and calculates confidence scores based on text richness — making it behaviorally plausible.

**Trade-off:** The mock can't handle novel phrasing or deeply contextual tickets. A real LLM would improve recall significantly. The service module is designed to be swapped for Gemini/OpenAI with minimal changes.

---

### 1.2 File-Based Feedback Persistence (feedback.json)
**Decision:** Used a flat JSON file for feedback logging, not a database.

**Rationale:** A database would be overkill for a portfolio demo and adds significant setup complexity. JSON is human-readable, git-committable, and directly inspectable — making the Human-in-the-Loop feedback loop immediately transparent to any reviewer.

**Trade-off:** Not suitable for concurrent writes at scale. Migration path: swap `readFileSync/writeFileSync` for a SQLite or PostgreSQL call within the same route handler.

---

### 1.3 Auto-Analysis on Ticket Selection
**Decision:** Triggering AI analysis automatically when a user clicks a ticket (rather than requiring a manual button press).

**Rationale:** Reduces friction — an agentic system should feel proactive. The spinner communicates that "the agent is working," reinforcing the AI-native UX feel.

**Trade-off:** Burns analysis calls for tickets users may glance at and immediately leave. In production, a debounce or pre-analysis queue would be more efficient.

---

### 1.4 Dark Glassmorphism Design System
**Decision:** A premium dark-mode-only glassmorphism aesthetic over a neutral corporate theme.

**Rationale:** This is a portfolio project — first impressions matter. The dark/purple/cyan palette positions this as next-generation AI tooling, not a basic admin panel. Every colour choice (priority red/orange/yellow/green coding, indigo AI accents, emerald success states) was made for semantic clarity as well as aesthetics.

**Trade-off:** No light mode. For a real product, a theme toggle would be required for accessibility and user preference.

---

### 1.5 Colocation of AI Status on Ticket Cards
**Decision:** Added a small colour dot (green = reviewed, grey = pending) on each ticket card to reflect per-ticket AI analysis state.

**Rationale:** Gives the Team Lead persona at-a-glance visibility into queue coverage without needing to click into each ticket. The status bar progress ring provides the macro view; the per-card dots provide the micro view.

---

## 2. What Worked Well

- **Component decomposition** — Each component has a single clear responsibility. `useAnalysis` and `useTickets` hooks cleanly separate data-fetching concerns from UI.
- **The CSS design system** — A single `index.css` with CSS custom properties made colour/spacing consistent throughout without any CSS-in-JS overhead.
- **Feedback loop simplicity** — The three-action model (accept/reject/modify) maps directly to real RLHF data collection patterns: reward signal, negative signal, and preference data.
- **Vite proxy** — Configuring `server.proxy` in `vite.config.js` eliminated CORS issues in development without any code changes.

---

## 3. What I'd Change at Scale

| Area | Change |
|------|--------|
| **AI Backend** | Replace mock with streaming LLM API (Gemini/Claude); return analysis progressively |
| **Database** | Migrate feedback.json to PostgreSQL + Prisma ORM |
| **Auth** | Add JWT or OAuth2 — role-based views for Agent vs Team Lead vs PM |
| **Real-time** | WebSocket for live ticket arrival and collaborative viewing |
| **Testing** | Add Vitest unit tests for hooks + Playwright E2E for HITL workflow |
| **Retraining** | Pipe feedback.json to fine-tuning pipeline or RAG retrieval index |
| **Observability** | Add structured logging (Winston), request tracing, Sentry error tracking |
| **Accessibility** | Full WCAG 2.1 AA audit, ARIA live regions for dynamic content |

---

## 4. Human-in-the-Loop Design Philosophy

The three-action feedback model (accept / reject / modify) was deliberately chosen to mirror industry RLHF (Reinforcement Learning from Human Feedback) data patterns:

- **Accept** → positive reward signal (the model was right)  
- **Reject** → negative signal (the model was wrong)  
- **Modify** → preference data (here's what the correct answer looks like)  

Over time, a real system would:
1. Analyse patterns in rejected/modified tickets to identify weak spots
2. Use accepted resolutions as golden examples for few-shot prompting
3. Weight confidence scores against real acceptance rates for calibration

The `feedback.json` schema is structured to feed directly into such a pipeline.

---

*End of Retrospective*
