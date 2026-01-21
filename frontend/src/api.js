const BASE = 'http://localhost:4000/api'

function getToken() {
  return localStorage.getItem('token')
}

async function call(path, opts = {}) {
  const headers = opts.headers || {}
  headers['Content-Type'] = headers['Content-Type'] || 'application/json'
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, { ...opts, headers })
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      const data = await res.json()
      return data
    } catch (e) {
      return { error: 'Invalid JSON response', status: res.status }
    }
  }

  // fallback: return text or status
  try {
    const text = await res.text()
    return { text, status: res.status }
  } catch (e) {
    return { error: 'No response body', status: res.status }
  }
}

export async function register(email, password) {
  const res = await call('/register', { method: 'POST', body: JSON.stringify({ email, password }) })
  if (res.token) localStorage.setItem('token', res.token)
  return res
}

export async function login(email, password) {
  const res = await call('/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  if (res.token) localStorage.setItem('token', res.token)
  return res
}

export async function generateRoadmap(email, skill) {
  return call('/roadmap/generate', { method: 'POST', body: JSON.stringify({ email, skill }) })
}

export async function validateToken() {
  return call('/protected', { method: 'GET' })
}

export function logout() {
  localStorage.removeItem('token')
}

export async function getProfile() {
  return call('/profile', { method: 'GET' })
}

export async function saveProfile({ learning_goal, current_level, time_per_day, target_deadline }) {
  return call('/profile', { method: 'POST', body: JSON.stringify({ learning_goal, current_level, time_per_day, target_deadline }) })
}

export async function generateRoadmapLLM({ goal, current_level, time_per_day, target_deadline }) {
  return call('/generate-roadmap', { method: 'POST', body: JSON.stringify({ goal, current_level, time_per_day, target_deadline }) })
}

export async function getCurrentTask() {
  return call('/tasks/current', { method: 'GET' })
}

export async function completeTask(id) {
  return call(`/tasks/${id}/complete`, { method: 'POST' })
}

export async function getTasks() {
  return call('/tasks', { method: 'GET' })
}

export async function getCoachMessage(params = {}) {
  const qs = new URLSearchParams(params).toString();
  return call(`/coach-message${qs ? '?' + qs : ''}`, { method: 'GET' })
}

export async function getProgress() {
  return call('/progress', { method: 'GET' })
}
