// Mock Ticket Data Generator
// Generates 50 realistic customer support tickets

const firstNames = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'James', 'Sophia', 'William',
  'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry', 'Amelia',
  'Alexander', 'Harper', 'Daniel', 'Evelyn', 'Sebastian', 'Aria', 'Jack',
  'Ella', 'Owen', 'Scarlett', 'Michael', 'Grace', 'Ethan', 'Lily', 'Aiden'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson'
];

const categories = ['billing', 'technical', 'account', 'product', 'general'];
const priorities = ['low', 'medium', 'high', 'critical'];
const statuses = ['open', 'in-progress', 'resolved'];

const ticketTemplates = [
  // Billing
  { category: 'billing', title: 'Unexpected charge on my account', description: 'I noticed a charge of $49.99 on my credit card statement from last Tuesday that I don\'t recognize. I only have the basic plan which should be $19.99/month. Can you explain this discrepancy and issue a refund if it\'s an error?' },
  { category: 'billing', title: 'Unable to update payment method', description: 'I\'ve been trying to update my credit card information for the past hour but the payment page keeps throwing an error. My current card expires next week and I need to update before the next billing cycle.' },
  { category: 'billing', title: 'Requesting refund for downtime', description: 'Your service was down for approximately 6 hours last Thursday, which caused our team to lose an entire afternoon of work. According to your SLA, we should be eligible for a prorated refund. Please process this.' },
  { category: 'billing', title: 'Double charged for subscription', description: 'I was charged twice this month for my Pro subscription — once on the 1st and again on the 5th. The total amount deducted is $79.98 instead of $39.99. I need the duplicate charge reversed immediately.' },
  { category: 'billing', title: 'Discount code not applied at checkout', description: 'I used the promo code SAVE20 during checkout but my invoice shows the full price. The discount was supposed to give me 20% off. Can you retroactively apply the discount?' },
  { category: 'billing', title: 'Invoice shows wrong company name', description: 'The invoices generated for our account show "Acme Corp" but our company name is "Acme Corporation Ltd." This is causing issues with our accounting department. Please update the billing name.' },
  { category: 'billing', title: 'Need to switch from annual to monthly billing', description: 'We need to switch from annual billing to monthly. Our budget cycle has changed and we can no longer pre-pay for the full year. What is the process and will we get a prorated refund for the remaining months?' },
  { category: 'billing', title: 'Tax exemption not being applied', description: 'We are a registered non-profit organization and our tax exemption certificate was uploaded 3 weeks ago. However, our latest invoice still includes sales tax. Please apply the exemption and credit the tax amount.' },
  { category: 'billing', title: 'Currency conversion fees on international billing', description: 'As a customer based in the UK, I\'m being charged in USD which leads to conversion fees from my bank. Do you support billing in GBP or EUR? The fees are adding up significantly over time.' },
  { category: 'billing', title: 'Charge after cancellation', description: 'I cancelled my subscription on March 15th and received a confirmation email. However, I was still charged on April 1st. I need an immediate refund and confirmation that no further charges will occur.' },

  // Technical
  { category: 'technical', title: 'API returning 500 errors intermittently', description: 'Our integration with your API has been returning 500 Internal Server Errors approximately 15% of the time since yesterday morning. The errors seem random — the same request might succeed on retry. This is impacting our production environment.' },
  { category: 'technical', title: 'Dashboard loading extremely slowly', description: 'The main dashboard takes over 30 seconds to load, and sometimes times out completely. This started happening after the latest update. We\'re using Chrome 120 on Windows 11. Other pages seem to load fine.' },
  { category: 'technical', title: 'Data export failing for large datasets', description: 'When I try to export reports with more than 10,000 rows, the export process hangs at 60% and eventually fails with a timeout error. Smaller exports work fine. We need this data for our quarterly review.' },
  { category: 'technical', title: 'SSO login broken after password change', description: 'After changing my password through our company\'s Azure AD, I can no longer log in via SSO. The page redirects to a blank screen. Other team members who haven\'t changed their passwords can still log in.' },
  { category: 'technical', title: 'Webhook payloads missing required fields', description: 'Since the v2.3 update, our webhook payloads no longer include the `user_id` and `timestamp` fields. These are critical for our downstream processing. Was this an intentional change or a regression?' },
  { category: 'technical', title: 'Mobile app crashing on launch', description: 'The iOS app crashes immediately after the splash screen on my iPhone 15 Pro running iOS 17.3. I\'ve tried reinstalling and clearing the cache. The Android version works fine on my test device.' },
  { category: 'technical', title: 'Search functionality returning irrelevant results', description: 'The search bar is returning completely unrelated results. Searching for "billing invoice" returns articles about password resets. This seems like an indexing issue. It was working correctly last week.' },
  { category: 'technical', title: 'File upload size limit too restrictive', description: 'We need to upload CAD files that are typically 50-100MB, but the upload limit appears to be 25MB. Is there a way to increase this limit for our enterprise account? Our workflow depends on sharing these files.' },
  { category: 'technical', title: 'Automated reports not being sent', description: 'Our scheduled daily reports that were configured to be emailed at 8 AM have stopped arriving. The last one we received was 5 days ago. The schedule still appears active in the settings.' },
  { category: 'technical', title: 'Integration with Slack stopped working', description: 'Our Slack integration that posts notifications to our #alerts channel has stopped working. We haven\'t made any changes on our end. The integration shows as "connected" in settings but no messages come through.' },

  // Account
  { category: 'account', title: 'Need to transfer ownership of organization', description: 'Our original account owner, John Davies, has left the company. We need to transfer full admin ownership to me (Sarah Chen). I have approval from our VP of Operations and can provide any documentation needed.' },
  { category: 'account', title: 'Unable to add new team members', description: 'When I try to invite new users through the admin panel, I get an error saying "Seat limit reached" even though we should have 5 available seats on our plan. We just upgraded last month to the Team plan for 20 users.' },
  { category: 'account', title: 'Two-factor authentication locked me out', description: 'I got a new phone and didn\'t backup my 2FA codes. Now I can\'t log into my account. I have my recovery email set up but the recovery code email never arrives. I need access urgently for a client deadline.' },
  { category: 'account', title: 'Account shows wrong timezone', description: 'All timestamps in my account show Pacific Time but I\'m in Eastern Time. I\'ve changed the timezone setting three times but it keeps reverting. This is causing confusion with our scheduling features.' },
  { category: 'account', title: 'Data deletion request under GDPR', description: 'I am invoking my right to erasure under GDPR Article 17. Please delete all personal data associated with my account (email: user@example.com) within the 30-day compliance window. Confirm when complete.' },
  { category: 'account', title: 'Merge two duplicate accounts', description: 'I accidentally created two accounts — one with my work email and one with my personal email. Both have project data I need. Can you merge them into a single account under my work email?' },
  { category: 'account', title: 'Password reset email not arriving', description: 'I\'ve tried resetting my password five times in the last hour but the reset email never arrives. I\'ve checked spam, junk, and all filters. My email address is definitely correct. Other emails from your service arrive fine.' },
  { category: 'account', title: 'Unauthorized access detected on account', description: 'I received login notifications from two IP addresses I don\'t recognize — one from Brazil and one from Russia. I\'m based in Canada. I\'ve changed my password but I\'m worried my data may have been compromised.' },
  { category: 'account', title: 'Need to downgrade plan without losing data', description: 'We need to downgrade from Enterprise to Pro plan due to budget cuts. We want to make sure our existing projects, data, and configurations are preserved. Can you confirm what would be lost in a downgrade?' },
  { category: 'account', title: 'Account suspension without notification', description: 'My account was suspended this morning without any prior warning or email notification. I\'ve been a paying customer for 3 years. Our entire team is blocked from accessing their work. Please restore immediately.' },

  // Product
  { category: 'product', title: 'Feature request: dark mode', description: 'Many of our team members work late shifts and the bright white interface causes eye strain. A dark mode option would significantly improve their experience. Several competitors already offer this feature.' },
  { category: 'product', title: 'Can you add keyboard shortcuts?', description: 'As a power user, I\'d love keyboard shortcuts for common actions like creating new items (Ctrl+N), searching (Ctrl+K), and navigating between views. This would speed up my workflow considerably.' },
  { category: 'product', title: 'Need bulk action support', description: 'We frequently need to update the status of 50+ items at once. Currently we have to click each one individually which takes 20+ minutes. A "select all" with bulk status change would save hours per week.' },
  { category: 'product', title: 'Mobile app missing offline mode', description: 'Our field technicians often work in areas with poor connectivity. They need to be able to view and update records offline, with changes syncing when they regain connection. This is a dealbreaker for our use case.' },
  { category: 'product', title: 'Custom fields are too limited', description: 'We need more than 10 custom fields per entity. Our industry (healthcare) requires extensive metadata tracking. Also, we need dropdown and multi-select custom field types, not just text and number.' },
  { category: 'product', title: 'Request: Gantt chart view for projects', description: 'The current list and board views are useful but we really need a Gantt chart view to visualize timelines and dependencies. We\'re managing complex projects with many interdependent tasks.' },
  { category: 'product', title: 'Email notifications are too frequent', description: 'I receive 50+ email notifications daily and there\'s no granular control. I only want notifications for mentions and assignments, not every comment on threads I\'ve participated in. A notification preferences page would help.' },
  { category: 'product', title: 'Need API rate limit increase', description: 'Our enterprise integration makes approximately 5,000 API calls per hour, but the current limit is 1,000. We need an increase to support our automation workflows. We\'re willing to upgrade plans if needed.' },
  { category: 'product', title: 'Calendar integration only supports Google', description: 'Many of our team members use Outlook/Microsoft 365 calendars. The current calendar integration only supports Google Calendar. Adding Outlook support would allow our whole team to benefit from this feature.' },
  { category: 'product', title: 'Reporting dashboard needs more chart types', description: 'The current reporting only offers bar charts and tables. We need line charts for trends, pie charts for distributions, and the ability to create custom dashboards with multiple widgets for our stakeholder presentations.' },

  // General
  { category: 'general', title: 'How do I get started with the API?', description: 'I\'m a developer looking to integrate your service into our application. Where can I find the API documentation? I\'ve looked through the help center but can only find end-user guides, not developer resources.' },
  { category: 'general', title: 'What\'s included in the Enterprise plan?', description: 'We\'re evaluating your Enterprise plan for our organization of 500+ users. Can you provide a detailed breakdown of features, SLA terms, support levels, and any volume discounts available?' },
  { category: 'general', title: 'Upcoming maintenance schedule', description: 'Our operations team needs to plan around any scheduled maintenance windows. Can you share the maintenance schedule for the next quarter? We need at least 48 hours advance notice for any downtime.' },
  { category: 'general', title: 'Compliance certification documentation', description: 'Our security team requires SOC 2 Type II and ISO 27001 compliance documentation before we can proceed with procurement. Can you provide these certificates or point me to where they\'re published?' },
  { category: 'general', title: 'Training resources for new team members', description: 'We\'re onboarding 15 new team members next month. Do you offer training sessions, webinars, or a structured onboarding program? We\'d also appreciate any training materials we can distribute internally.' },
  { category: 'general', title: 'Partnership or reseller inquiry', description: 'I represent a managed services company and we\'d like to explore a reseller partnership. We have 200+ clients who could benefit from your platform. Who should I speak with about partnership opportunities?' },
  { category: 'general', title: 'Service status page not updating', description: 'Your status page (status.example.com) shows all systems operational but multiple users in our organization are experiencing issues. Is the status page being updated in real-time? We rely on it for incident awareness.' },
  { category: 'general', title: 'Feedback on recent UI redesign', description: 'The recent UI update moved several frequently-used buttons and changed the navigation structure. Our team is struggling with the new layout. The old sidebar navigation was much more intuitive for our workflow.' },
  { category: 'general', title: 'Request for case study or references', description: 'We\'re in the final stages of vendor evaluation and our CTO has asked for case studies from companies in the fintech sector using your platform. Can you share any relevant references or arrange a call with a reference customer?' },
  { category: 'general', title: 'Data residency options for EU customers', description: 'We\'re an EU-based company and need to ensure our data is stored within EU borders to comply with local regulations. Do you offer EU data residency? If so, is there a migration path for existing accounts?' },
];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysBack = 30) {
  const now = new Date();
  const past = new Date(now.getTime() - Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return past.toISOString();
}

function generateTickets() {
  return ticketTemplates.map((template, index) => {
    const id = `TKT-${String(index + 1).padStart(3, '0')}`;
    const firstName = randomElement(firstNames);
    const lastName = randomElement(lastNames);
    
    // Weight statuses — more open tickets for realism
    const statusWeights = { 'open': 0.5, 'in-progress': 0.3, 'resolved': 0.2 };
    const rand = Math.random();
    let status;
    if (rand < statusWeights['open']) status = 'open';
    else if (rand < statusWeights['open'] + statusWeights['in-progress']) status = 'in-progress';
    else status = 'resolved';

    // Priority weighted towards medium
    const priorityWeights = { 'low': 0.2, 'medium': 0.4, 'high': 0.25, 'critical': 0.15 };
    const pRand = Math.random();
    let priority;
    if (pRand < priorityWeights['low']) priority = 'low';
    else if (pRand < priorityWeights['low'] + priorityWeights['medium']) priority = 'medium';
    else if (pRand < priorityWeights['low'] + priorityWeights['medium'] + priorityWeights['high']) priority = 'high';
    else priority = 'critical';

    return {
      id,
      title: template.title,
      description: template.description,
      customer_name: `${firstName} ${lastName}`,
      created_at: randomDate(30),
      status,
      category: template.category,
      priority,
    };
  }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

// Generate once and cache
let cachedTickets = null;

export function getTickets() {
  if (!cachedTickets) {
    cachedTickets = generateTickets();
  }
  return cachedTickets;
}

export function getTicketById(id) {
  const tickets = getTickets();
  return tickets.find(t => t.id === id) || null;
}
