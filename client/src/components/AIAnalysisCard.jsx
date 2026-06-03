const SENTIMENT_EMOJI = { positive: '😊', neutral: '😐', negative: '😠' }
const CATEGORY_EMOJI  = { billing: '💳', technical: '🔧', account: '👤', product: '📦', general: '💬' }

export default function AIAnalysisCard({ analysis, onAccept, onReject, onModify, feedbackStatus }) {
  const {
    category, priority_score, sentiment, confidence, suggested_resolution, model, analysed_at
  } = analysis

  const confidencePct = Math.round(confidence * 100)
  const isDone = !!feedbackStatus

  const scoreColor = priority_score >= 5 ? 'var(--priority-critical)'
    : priority_score >= 4 ? 'var(--priority-high)'
    : priority_score >= 3 ? 'var(--priority-medium)'
    : 'var(--priority-low)'

  return (
    <div className="ai-card">
      {/* Header */}
      <div className="ai-card-header">
        <div className="ai-card-title">
          <span className="ai-icon">🤖</span>
          AI Agent Analysis
        </div>
        <span className="ai-model-tag">{model} · {new Date(analysed_at).toLocaleTimeString()}</span>
      </div>

      <div className="ai-card-body">
        {/* Analysis grid */}
        <div className="analysis-grid">

          {/* Category */}
          <div className="analysis-item">
            <div className="analysis-label">Category</div>
            <div className="analysis-value">
              {CATEGORY_EMOJI[category] ?? '📌'} {category?.charAt(0).toUpperCase() + category?.slice(1)}
            </div>
          </div>

          {/* Sentiment */}
          <div className="analysis-item">
            <div className="analysis-label">Sentiment</div>
            <div className="analysis-value">
              <span className={`badge badge-sentiment-${sentiment}`} style={{ fontSize: 13, padding: '4px 10px' }}>
                {SENTIMENT_EMOJI[sentiment]} {sentiment?.charAt(0).toUpperCase() + sentiment?.slice(1)}
              </span>
            </div>
          </div>

          {/* Priority Score */}
          <div className="analysis-item">
            <div className="analysis-label">Priority Score</div>
            <div className="analysis-value" style={{ color: scoreColor }}>
              {priority_score} / 5
            </div>
            <div className="priority-score-wrap">
              <div className="score-dots">
                {[1,2,3,4,5].map(n => (
                  <div
                    key={n}
                    className={`score-dot${n <= priority_score ? ` filled-${priority_score}` : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Analysed at */}
          <div className="analysis-item">
            <div className="analysis-label">Status</div>
            <div className="analysis-value" style={{ fontSize: 12, color: 'var(--accent-success)' }}>
              ✅ Analysis Complete
            </div>
          </div>

          {/* Confidence — full width */}
          <div className="confidence-wrap">
            <div className="confidence-header">
              <span className="confidence-label">AI Confidence</span>
              <span className="confidence-value">{confidencePct}%</span>
            </div>
            <div className="confidence-bar-track">
              <div className="confidence-bar-fill" style={{ width: `${confidencePct}%` }} />
            </div>
          </div>
        </div>

        {/* Suggested Resolution */}
        <div className="resolution-wrap">
          <div className="resolution-label">
            <span>💡</span> Suggested Resolution
          </div>
          <p className="resolution-text">{suggested_resolution}</p>
        </div>

        {/* Feedback status banner */}
        {feedbackStatus && (
          <div className={`feedback-banner ${feedbackStatus}`}>
            <span>
              {feedbackStatus === 'accepted' && '✅ You accepted this recommendation'}
              {feedbackStatus === 'rejected' && '❌ You rejected this recommendation'}
              {feedbackStatus === 'modified' && '✏️ You submitted a modified recommendation'}
            </span>
            <span style={{ fontSize: 10, opacity: 0.7 }}>Logged for model learning</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="ai-actions">
          <button
            id="btn-accept-ai"
            className={`btn btn-accept${feedbackStatus === 'accepted' ? ' done' : ''}`}
            onClick={onAccept}
            disabled={isDone}
            title="Accept AI recommendation"
          >
            ✅ Accept
          </button>
          <button
            id="btn-reject-ai"
            className={`btn btn-reject${feedbackStatus === 'rejected' ? ' done' : ''}`}
            onClick={onReject}
            disabled={isDone}
            title="Reject AI recommendation"
          >
            ❌ Reject
          </button>
          <button
            id="btn-modify-ai"
            className="btn btn-modify"
            onClick={onModify}
            disabled={isDone}
            title="Modify AI recommendation"
          >
            ✏️ Modify
          </button>
        </div>
      </div>
    </div>
  )
}
