import { useMemo } from 'react'

export default function StatusBar({ stats }) {
  const { total = 0, reviewed = 0, pending = 0 } = stats

  const pct = total > 0 ? Math.round((reviewed / total) * 100) : 0

  // SVG ring
  const radius = 12
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="status-bar">
      {/* Progress ring */}
      <div className="progress-ring-wrap">
        <svg width="32" height="32" className="progress-ring">
          <circle
            className="progress-ring-track"
            cx="16" cy="16" r={radius}
          />
          <circle
            className="progress-ring-fill"
            cx="16" cy="16" r={radius}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
          />
        </svg>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-accent)', fontVariantNumeric: 'tabular-nums' }}>
          {pct}%
        </span>
      </div>

      <div className="status-divider" />

      <div className="status-stat">
        <span className="status-stat-value" style={{ color: 'var(--accent-success)' }}>{reviewed}</span>
        <span>reviewed</span>
      </div>

      <div className="status-divider" />

      <div className="status-stat">
        <span className="status-stat-value" style={{ color: 'var(--text-muted)' }}>{pending}</span>
        <span>pending</span>
      </div>

      <div className="status-divider" />

      <div className="status-stat">
        <span className="status-stat-value">{total}</span>
        <span>total</span>
      </div>
    </div>
  )
}
