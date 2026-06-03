import axios from 'axios'

const api = axios.create({
  baseURL: 'https://agentic-support-platform-4g0q.onrender.com/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

export const fetchTickets = () => api.get('/tickets')

export const analyseTicket = (id) => api.post(`/tickets/${id}/analyse`)

export const submitFeedback = (id, { action, ai_recommendation, human_override }) =>
  api.post(`/tickets/${id}/feedback`, { action, ai_recommendation, human_override })

export const fetchFeedbackStats = () => api.get('/tickets/feedback/stats')

export default api
