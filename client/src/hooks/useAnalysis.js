import { useState, useCallback } from 'react'
import { analyseTicket, submitFeedback } from '../services/api'

export function useAnalysis() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [feedbackStatus, setFeedbackStatus] = useState(null) // null | 'accepted' | 'rejected' | 'modified'

  const run = useCallback(async (ticketId) => {
    setLoading(true)
    setError(null)
    setAnalysis(null)
    setFeedbackStatus(null)
    try {
      const { data } = await analyseTicket(ticketId)
      setAnalysis(data.analysis)
    } catch (err) {
      setError(err.message || 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }, [])

  const sendFeedback = useCallback(async (ticketId, action, humanOverride = null) => {
    try {
      await submitFeedback(ticketId, {
        action,
        ai_recommendation: analysis,
        human_override: humanOverride,
      })
      setFeedbackStatus(action)
    } catch (err) {
      console.error('Feedback error:', err)
    }
  }, [analysis])

  const reset = useCallback(() => {
    setAnalysis(null)
    setError(null)
    setFeedbackStatus(null)
  }, [])

  return { analysis, loading, error, feedbackStatus, run, sendFeedback, reset }
}
