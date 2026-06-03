import { useState, useMemo } from 'react'
import TicketCard from './TicketCard'

const CATEGORIES = ['all', 'billing', 'technical', 'account', 'product', 'general']
const PRIORITIES  = ['all', 'critical', 'high', 'medium', 'low']
const STATUSES    = ['all', 'open', 'in-progress', 'resolved']

export default function TicketList({ tickets, selectedId, onSelect, loading }) {
  const [search, setSearch]       = useState('')
  const [category, setCategory]   = useState('all')
  const [priority, setPriority]   = useState('all')
  const [status, setStatus]       = useState('all')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tickets.filter(t => {
      const matchSearch   = !q || t.title.toLowerCase().includes(q) || t.customer_name.toLowerCase().includes(q)
      const matchCategory = category === 'all' || t.category === category
      const matchPriority = priority === 'all' || t.priority === priority
      const matchStatus   = status   === 'all' || t.status   === status
      return matchSearch && matchCategory && matchPriority && matchStatus
    })
  }, [tickets, search, category, priority, status])

  return (
    <div className="ticket-list-panel">
      <div className="ticket-list-header">
        <div className="ticket-list-title">Support Tickets</div>

        {/* Search */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            id="ticket-search"
            className="search-input"
            type="text"
            placeholder="Search tickets or customers…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Priority filter */}
        <div className="filter-bar" style={{ marginBottom: 6 }}>
          {PRIORITIES.map(p => (
            <button
              key={p}
              className={`filter-chip${priority === p ? ' active' : ''}`}
              onClick={() => setPriority(p)}
            >
              {p === 'all' ? 'All Priority' : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="filter-bar" style={{ marginBottom: 6 }}>
          {STATUSES.map(s => (
            <button
              key={s}
              className={`filter-chip${status === s ? ' active' : ''}`}
              onClick={() => setStatus(s)}
            >
              {s === 'all' ? 'All Status' : s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="filter-bar">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`filter-chip${category === c ? ' active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="ticket-scroll">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid var(--border-subtle)', marginBottom: 8, background: 'rgba(255,255,255,0.02)' }}>
              <div className="skeleton skeleton-line" style={{ width: '40%', marginBottom: 8 }} />
              <div className="skeleton skeleton-line" style={{ width: '90%', marginBottom: 4 }} />
              <div className="skeleton skeleton-line" style={{ width: '65%' }} />
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', fontSize: 13 }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
            No tickets match your filters
          </div>
        ) : (
          filtered.map(ticket => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              selected={ticket.id === selectedId}
              onClick={onSelect}
            />
          ))
        )}
      </div>

      {/* Footer count */}
      {!loading && (
        <div style={{
          flexShrink: 0,
          padding: '8px 16px',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: 11,
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          Showing {filtered.length} of {tickets.length} tickets
        </div>
      )}
    </div>
  )
}
