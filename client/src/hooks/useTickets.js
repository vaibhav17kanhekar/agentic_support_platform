import { useState, useEffect, useCallback } from 'react'
import { fetchTickets } from '../services/api'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [stats, setStats] = useState({ total: 0, reviewed: 0, pending: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await fetchTickets()
      setTickets(data.tickets)
      setStats({ total: data.total, reviewed: data.reviewed, pending: data.pending })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  // Allow external code to re-fetch (e.g. after analysis to update ai_status)
  const refresh = useCallback(() => load(), [load])

  return { tickets, stats, loading, error, refresh }
}
