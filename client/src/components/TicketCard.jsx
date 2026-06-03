import { useMemo } from 'react'

const PRIORITY_LABELS = { critical: '🔴 Critical', high: '🟠 High', medium: '🟡 Medium', low: '🟢 Low' }
const STATUS_LABELS    = { open: 'Open', 'in-progress': 'In Progress', resolved: 'Resolved' }

function timeAgo(isoString) {
  const diff = Date.now() - new Date(isoString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function TicketCard({ ticket, selected, onClick }) {
  const { id, title, customer_name, created_at, status, priority, category, ai_status } = ticket

  return (
    <div
      className={`ticket-card priority-${priority}${selected ? ' selected' : ''}`}
      onClick={() => onClick(ticket)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(ticket)}
      aria-selected={selected}
    >
      <div className="ticket-card-top">
        <span className="ticket-id">{id}</span>
        <div
          className={`ticket-ai-dot ${ai_status}`}
          title={ai_status === 'reviewed' ? 'AI reviewed' : 'Pending AI review'}
        />
      </div>

      <div className="ticket-title">{title}</div>

      <div className="ticket-card-meta">
        <span className="ticket-customer">👤 {customer_name}</span>
        <span className={`badge badge-priority-${priority}`}>
          {PRIORITY_LABELS[priority] ?? priority}
        </span>
        <span className={`badge badge-status-${status}`}>
          {STATUS_LABELS[status] ?? status}
        </span>
      </div>

      <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className={`badge badge-category`}>{category}</span>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{timeAgo(created_at)}</span>
      </div>
    </div>
  )
}
