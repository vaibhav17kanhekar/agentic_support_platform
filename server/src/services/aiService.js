// AI Analysis Service
// Sophisticated mock AI analysis engine that generates realistic results
// Ready to swap for real AI (Gemini, OpenAI, Claude) via environment config

const categoryKeywords = {
  billing: ['charge', 'payment', 'invoice', 'refund', 'subscription', 'price', 'billing', 'fee', 'cost', 'discount', 'promo', 'tax', 'currency', 'cancel'],
  technical: ['error', 'bug', 'crash', 'slow', 'loading', 'api', 'integration', 'webhook', 'export', 'sso', 'login', '500', 'timeout', 'fail', 'broken'],
  account: ['account', 'password', 'access', '2fa', 'ownership', 'team', 'member', 'user', 'permission', 'locked', 'suspend', 'gdpr', 'merge', 'delete'],
  product: ['feature', 'request', 'improvement', 'add', 'support', 'mode', 'keyboard', 'bulk', 'custom', 'offline', 'notification', 'chart', 'limit'],
  general: ['help', 'question', 'information', 'documentation', 'training', 'enterprise', 'partnership', 'status', 'compliance', 'feedback', 'case study'],
};

const sentimentSignals = {
  negative: ['frustrated', 'angry', 'unacceptable', 'terrible', 'worst', 'immediately', 'urgently', 'blocked', 'lost', 'broken', 'without warning', 'never', 'struggling', 'worried', 'dealbreaker', 'compromised'],
  positive: ['love', 'great', 'appreciate', 'thank', 'wonderful', 'excellent', 'fantastic', 'please', 'helpful', 'looking forward'],
  neutral: [],
};

const resolutionTemplates = {
  billing: [
    "I've reviewed the billing records for this account. The discrepancy appears to be {issue_detail}. I recommend issuing a credit of the overcharged amount and sending a corrected invoice. The customer should see the adjustment within 3-5 business days.",
    "Based on the account history, this billing concern relates to {issue_detail}. I suggest verifying the billing cycle dates, confirming the current plan tier, and providing a detailed invoice breakdown to the customer.",
    "This billing issue can be resolved by {issue_detail}. I recommend escalating to the billing team with a priority flag, as the customer's payment status may be affected by the upcoming billing cycle.",
  ],
  technical: [
    "After analysing the reported symptoms, this appears to be related to {issue_detail}. I recommend the following steps: (1) Check the service status for any ongoing incidents, (2) Review recent deployment logs for regressions, (3) Escalate to the engineering team with the error details and customer's environment info.",
    "The technical issue described matches a known pattern related to {issue_detail}. Suggested resolution: Clear the application cache, verify the customer's browser/OS version compatibility, and if the issue persists, collect diagnostic logs for the engineering team.",
    "This technical problem is likely caused by {issue_detail}. I suggest creating an internal bug report, providing the customer with a workaround in the meantime, and scheduling a follow-up once the fix is deployed.",
  ],
  account: [
    "For this account-related request regarding {issue_detail}, I recommend: (1) Verify the customer's identity through the standard verification process, (2) Process the requested changes with appropriate documentation, (3) Confirm the changes via email and update the account notes.",
    "This account issue involves {issue_detail}. The recommended course of action is to follow the account management SOP, ensure all compliance requirements are met, and provide the customer with confirmation of the changes within 24 hours.",
    "To resolve this account matter regarding {issue_detail}, ensure proper authorisation is obtained, make the necessary account adjustments, and document all changes in the customer's account history for audit purposes.",
  ],
  product: [
    "The customer is requesting {issue_detail}. I recommend logging this in our feature request tracker, linking it to similar requests from other customers, and providing the customer with our current product roadmap visibility. This appears to be a commonly requested enhancement.",
    "Regarding the product feedback on {issue_detail}: I suggest acknowledging the customer's input, checking if this feature is on the current roadmap, and offering any available workarounds or alternative approaches in the meantime.",
    "This product request for {issue_detail} aligns with several similar tickets we've received. I recommend tagging it for the product team's quarterly review, sending the customer a personalised response about our development priorities, and adding them to the beta notification list.",
  ],
  general: [
    "For this general inquiry about {issue_detail}, I recommend providing the customer with relevant documentation links, offering to schedule a call if they need more detailed guidance, and ensuring they have the right contact information for future queries.",
    "This inquiry regarding {issue_detail} can be addressed by sharing our knowledge base articles, connecting the customer with the appropriate team, and following up within 48 hours to ensure their question was fully resolved.",
    "To address this general request about {issue_detail}, I suggest providing a comprehensive response covering all aspects of their query, linking to self-service resources, and proactively offering related information they may find useful.",
  ],
};

function detectCategory(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  const scores = {};

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    scores[category] = keywords.reduce((score, keyword) => {
      return score + (text.includes(keyword) ? 1 : 0);
    }, 0);
  }

  const topCategory = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return topCategory[0];
}

function detectSentiment(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  
  let negScore = sentimentSignals.negative.reduce((s, w) => s + (text.includes(w) ? 1 : 0), 0);
  let posScore = sentimentSignals.positive.reduce((s, w) => s + (text.includes(w) ? 1 : 0), 0);

  if (negScore > posScore + 1) return 'negative';
  if (posScore > negScore + 1) return 'positive';
  if (negScore > 0) return 'negative';
  return 'neutral';
}

function calculatePriorityScore(ticket) {
  let score = 2; // baseline

  // Priority mapping
  const priorityMap = { 'critical': 5, 'high': 4, 'medium': 3, 'low': 1 };
  score = priorityMap[ticket.priority] || 3;

  // Adjust based on keywords
  const text = `${ticket.title} ${ticket.description}`.toLowerCase();
  if (text.includes('immediately') || text.includes('urgently') || text.includes('blocked')) score = Math.min(5, score + 1);
  if (text.includes('when you get a chance') || text.includes('no rush')) score = Math.max(1, score - 1);

  return score;
}

function calculateConfidence(ticket) {
  const text = `${ticket.title} ${ticket.description}`.toLowerCase();
  let confidence = 0.72; // baseline

  // More descriptive text → higher confidence
  if (text.length > 200) confidence += 0.08;
  if (text.length > 400) confidence += 0.05;

  // Clear category signals → higher confidence
  for (const keywords of Object.values(categoryKeywords)) {
    const matches = keywords.filter(k => text.includes(k)).length;
    if (matches >= 3) confidence += 0.07;
  }

  // Add slight randomness
  confidence += (Math.random() - 0.5) * 0.1;

  return Math.min(0.98, Math.max(0.45, Number(confidence.toFixed(2))));
}

function generateResolution(category, title, description) {
  const templates = resolutionTemplates[category] || resolutionTemplates.general;
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // Extract a brief issue descriptor
  const words = title.toLowerCase().split(' ').slice(0, 6).join(' ');
  return template.replace('{issue_detail}', words);
}

// Simulate processing delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Store analysis results in memory
const analysisCache = new Map();

export async function analyseTicket(ticket) {
  // Check cache first
  if (analysisCache.has(ticket.id)) {
    return analysisCache.get(ticket.id);
  }

  // Simulate AI processing time (300-800ms)
  await delay(300 + Math.random() * 500);

  const category = detectCategory(ticket.title, ticket.description);
  const priorityScore = calculatePriorityScore(ticket);
  const sentiment = detectSentiment(ticket.title, ticket.description);
  const confidence = calculateConfidence(ticket);
  const suggestedResolution = generateResolution(category, ticket.title, ticket.description);

  const result = {
    ticket_id: ticket.id,
    category,
    priority_score: priorityScore,
    sentiment,
    confidence,
    suggested_resolution: suggestedResolution,
    analysed_at: new Date().toISOString(),
    model: 'agentic-triage-v1.0-mock',
  };

  // Cache the result
  analysisCache.set(ticket.id, result);

  return result;
}

export function getAnalysisCache() {
  return analysisCache;
}

export function clearAnalysisCache(ticketId) {
  if (ticketId) {
    analysisCache.delete(ticketId);
  } else {
    analysisCache.clear();
  }
}
