import { useState, useEffect } from 'react'
import { fetchFeedbackStats } from '../services/api'

export default function ModelLearningIndicator() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchFeedbackStats()
        setCount(data.total || 0)
      } catch {
        // silent fail
      }
    }
    load()
    // Poll every 5s to detect new feedback
    const interval = setInterval(load, 5000)
    return () => clearInterval(interval)
  }, [])

  if (count === 0) return null

  return (
    <div className="model-learning" title={`${count} human overrides logged — model learning active`}>
      <div className="model-learning-dot" />
      <span>Model Learning · {count} override{count !== 1 ? 's' : ''}</span>
    </div>
  )
}
