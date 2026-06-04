import axios from 'axios'

// In dev mode (npm run dev), VITE_API_URL is not set → uses '/api'
// which Vite proxies to localhost:3001.
// In production (Vercel), set VITE_API_URL to the Render backend URL.
const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000, // 30s — Render free tier cold-starts can take 20-30s
  headers: { 'Content-Type': 'application/json' },
})

export const fetchTickets = () => api.get('/tickets')

export const analyseTicket = (id) => api.post(`/tickets/${id}/analyse`)

export const submitFeedback = (id, { action, ai_recommendation, human_override }) =>
  api.post(`/tickets/${id}/feedback`, { action, ai_recommendation, human_override })

export const fetchFeedbackStats = () => api.get('/tickets/feedback/stats')

export default api