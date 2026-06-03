import { useState, useEffect } from 'react'
import { useAnalysis } from '../hooks/useAnalysis'
import AIAnalysisCard from './AIAnalysisCard'
import HumanOverrideModal from './HumanOverrideModal'

const STATUS_LABELS = { open: 'Open', 'in-progress': 'In Progress', resolved: 'Resolved' }

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

export default function TicketDetailPanel({ ticket, onFeedbackSubmitted }) {
  const { analysis, loading, error, feedbackStatus, run, sendFeedback, reset } = useAnalysis()
  const [showModal, setShowModal] = useState(false)

  // Auto-analyse when ticket changes
  useEffect(() => {
    if (ticket) {
      reset()
      setShowModal(false)
      run(ticket.id)
    }
  }, [ticket?.id])

  const handleAccept = async () => {
    await sendFeedback(ticket.id, 'accepted')
    onFeedbackSubmitted?.()
  }

  const handleReject = async () => {
    await sendFeedback(ticket.id, 'rejected')
    onFeedbackSubmitted?.()
  }

  const handleModifySubmit = async (override) => {
    await sendFeedback(ticket.id, 'modified', override)
    setShowModal(false)
    onFeedbackSubmitted?.()
  }

  if (!ticket) {
    return (
      <div className="detail-panel">
        <div className="detail-empty">
          <div className="detail-empty-icon">🎯</div>
          <h2 className="detail-empty-title">Select a ticket to begin</h2>
          <p className="detail-empty-sub">
            Choose any ticket from the list on the left. The AI agent will automatically
            analyse it and generate a resolution suggestion.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="detail-panel">
        <div className="detail-scroll">
          {/* Ticket header */}
          <div>
            <div className="detail-ticket-id">{ticket.id}</div>
            <div className="detail-ticket-header">
              <h1 className="detail-ticket-title">{ticket.title}</h1>
            </div>
            <div className="detail-badges">
              <span className={`badge badge-priority-${ticket.priority}`}>
                {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)} Priority
              </span>
              <span className={`badge badge-status-${ticket.status}`}>
                {STATUS_LABELS[ticket.status]}
              </span>
              <span className="badge badge-category">{ticket.category}</span>
            </div>
          </div>

          {/* Meta grid */}
          <div className="detail-meta-grid">
            <div className="detail-meta-item">
              <div className="detail-meta-label">Customer</div>
              <div className="detail-meta-value">👤 {ticket.customer_name}</div>
            </div>
            <div className="detail-meta-item">
              <div className="detail-meta-label">Created</div>
              <div className="detail-meta-value">{formatDate(ticket.created_at)}</div>
            </div>
          </div>

          {/* Description */}
          <div className="detail-description">{ticket.description}</div>

          {/* AI section */}
          {loading ? (
            <div className="analysis-loading">
              <div className="ai-spinner" />
              <div className="analysis-loading-text">AI agent is analysing this ticket…</div>
            </div>
          ) : error ? (
            <div style={{
              padding: 'var(--space-5)',
              background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 'var(--radius-lg)',
              color: 'var(--priority-critical)',
              fontSize: 13,
              textAlign: 'center'
            }}>
              ⚠️ Analysis failed: {error}
              <br />
              <button
                className="btn btn-ghost"
                style={{ marginTop: 12 }}
                onClick={() => run(ticket.id)}
              >
                Retry
              </button>
            </div>
          ) : analysis ? (
            <AIAnalysisCard
              analysis={analysis}
              feedbackStatus={feedbackStatus}
              onAccept={handleAccept}
              onReject={handleReject}
              onModify={() => setShowModal(true)}
            />
          ) : null}
        </div>
      </div>

      {/* Override modal */}
      {showModal && (
        <HumanOverrideModal
          analysis={analysis}
          ticket={ticket}
          onSubmit={handleModifySubmit}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
