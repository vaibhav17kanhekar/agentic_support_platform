import { useState } from 'react'

const CATEGORIES = ['billing', 'technical', 'account', 'product', 'general']
const SENTIMENTS = ['positive', 'neutral', 'negative']

export default function HumanOverrideModal({ analysis, ticket, onSubmit, onClose }) {
  const [category, setCategory]     = useState(analysis?.category ?? '')
  const [priorityScore, setPriority] = useState(analysis?.priority_score ?? 3)
  const [sentiment, setSentiment]   = useState(analysis?.sentiment ?? 'neutral')
  const [resolution, setResolution] = useState(analysis?.suggested_resolution ?? '')

  const handleSubmit = () => {
    onSubmit({
      category,
      priority_score: Number(priorityScore),
      sentiment,
      suggested_resolution: resolution,
    })
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title" id="modal-title">✏️ Modify AI Recommendation</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              Ticket {ticket?.id} — Your changes will be logged for model improvement
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Category */}
          <div className="form-group">
            <label className="form-label" htmlFor="override-category">Category</label>
            <select
              id="override-category"
              className="form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Priority Score */}
          <div className="form-group">
            <label className="form-label" htmlFor="override-priority">
              Priority Score — <span style={{ color: 'var(--text-accent)' }}>{priorityScore} / 5</span>
            </label>
            <input
              id="override-priority"
              type="range"
              min="1"
              max="5"
              step="1"
              value={priorityScore}
              onChange={e => setPriority(e.target.value)}
              style={{
                width: '100%',
                accentColor: 'var(--accent-primary)',
                cursor: 'pointer',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
              <span>1 · Low</span><span>2</span><span>3 · Medium</span><span>4</span><span>5 · Critical</span>
            </div>
          </div>

          {/* Sentiment */}
          <div className="form-group">
            <label className="form-label" htmlFor="override-sentiment">Sentiment</label>
            <select
              id="override-sentiment"
              className="form-select"
              value={sentiment}
              onChange={e => setSentiment(e.target.value)}
            >
              {SENTIMENTS.map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Resolution */}
          <div className="form-group">
            <label className="form-label" htmlFor="override-resolution">Suggested Resolution</label>
            <textarea
              id="override-resolution"
              className="form-textarea"
              value={resolution}
              onChange={e => setResolution(e.target.value)}
              placeholder="Enter your revised resolution suggestion…"
              rows={4}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button
            id="btn-submit-override"
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!resolution.trim()}
          >
            Submit Override
          </button>
        </div>
      </div>
    </div>
  )
}
