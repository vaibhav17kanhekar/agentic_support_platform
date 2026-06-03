import { Router } from 'express';
import { getTickets, getTicketById } from '../data/ticketGenerator.js';
import { analyseTicket, getAnalysisCache } from '../services/aiService.js';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const router = Router();
const feedbackPath = join(__dirname, '..', 'data', 'feedback.json');

// Ensure feedback.json exists
if (!existsSync(feedbackPath)) {
  writeFileSync(feedbackPath, '[]', 'utf-8');
}

function readFeedback() {
  try {
    const data = readFileSync(feedbackPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeFeedback(data) {
  writeFileSync(feedbackPath, JSON.stringify(data, null, 2), 'utf-8');
}

// GET /api/tickets — Fetch all tickets
router.get('/', (req, res) => {
  const tickets = getTickets();
  const analysisCache = getAnalysisCache();
  
  // Enrich tickets with analysis status
  const enriched = tickets.map(ticket => ({
    ...ticket,
    ai_status: analysisCache.has(ticket.id) ? 'reviewed' : 'pending',
  }));

  res.json({
    total: enriched.length,
    reviewed: enriched.filter(t => t.ai_status === 'reviewed').length,
    pending: enriched.filter(t => t.ai_status === 'pending').length,
    tickets: enriched,
  });
});

// POST /api/tickets/:id/analyse — Trigger AI analysis for a ticket
router.post('/:id/analyse', async (req, res) => {
  const ticket = getTicketById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  try {
    const analysis = await analyseTicket(ticket);
    res.json({ ticket, analysis });
  } catch (error) {
    console.error('Analysis failed:', error);
    res.status(500).json({ error: 'AI analysis failed', details: error.message });
  }
});

// POST /api/tickets/:id/feedback — Log human override
router.post('/:id/feedback', (req, res) => {
  const ticket = getTicketById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const { action, ai_recommendation, human_override } = req.body;

  if (!action || !['accepted', 'rejected', 'modified'].includes(action)) {
    return res.status(400).json({ error: 'Invalid action. Must be: accepted, rejected, or modified' });
  }

  const feedbackEntry = {
    ticket_id: req.params.id,
    timestamp: new Date().toISOString(),
    action,
    ai_recommendation: ai_recommendation || null,
    human_override: human_override || null,
  };

  const feedbackLog = readFeedback();
  feedbackLog.push(feedbackEntry);
  writeFeedback(feedbackLog);

  res.json({
    message: 'Feedback logged successfully',
    entry: feedbackEntry,
    total_feedback: feedbackLog.length,
  });
});

// GET /api/feedback/stats — Get feedback summary
router.get('/feedback/stats', (req, res) => {
  const feedbackLog = readFeedback();

  const stats = {
    total: feedbackLog.length,
    accepted: feedbackLog.filter(f => f.action === 'accepted').length,
    rejected: feedbackLog.filter(f => f.action === 'rejected').length,
    modified: feedbackLog.filter(f => f.action === 'modified').length,
    recent: feedbackLog.slice(-5),
    last_updated: feedbackLog.length > 0 ? feedbackLog[feedbackLog.length - 1].timestamp : null,
  };

  res.json(stats);
});

export default router;
