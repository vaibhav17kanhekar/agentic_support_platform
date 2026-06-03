import { useState, useCallback } from 'react'
import { useTickets } from '../hooks/useTickets'
import TicketList from './TicketList'
import TicketDetailPanel from './TicketDetailPanel'
import StatusBar from './StatusBar'
import ModelLearningIndicator from './ModelLearningIndicator'

export default function Dashboard() {
  const { tickets, stats, loading, refresh } = useTickets()
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [mlRefreshKey, setMlRefreshKey] = useState(0)

  const handleSelect = useCallback((ticket) => {
    setSelectedTicket(ticket)
  }, [])

  const handleFeedbackSubmitted = useCallback(() => {
    // Refresh ticket list to update ai_status dots
    refresh()
    // Trigger ModelLearningIndicator re-poll
    setMlRefreshKey(k => k + 1)
  }, [refresh])

  return (
    <div className="app-shell">
      {/* Top nav / header */}
      <header className="app-header">
        <div className="app-logo">
          <div className="logo-icon">🤖</div>
          <span className="logo-text">Agentic Support</span>
          <span className="logo-badge">AI v1.0</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
          <StatusBar stats={stats} />
          <div style={{ width: 1, height: 20, background: 'var(--border-subtle)' }} />
          <ModelLearningIndicator key={mlRefreshKey} />
        </div>
      </header>

      {/* Main layout */}
      <main className="dashboard" role="main">
        <TicketList
          tickets={tickets}
          selectedId={selectedTicket?.id}
          onSelect={handleSelect}
          loading={loading}
        />
        <TicketDetailPanel
          ticket={selectedTicket}
          onFeedbackSubmitted={handleFeedbackSubmitted}
        />
      </main>
    </div>
  )
}
