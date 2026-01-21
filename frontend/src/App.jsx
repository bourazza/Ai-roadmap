import React, { useState, useEffect } from 'react'
import { register, login, validateToken, logout } from './api'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [currentTask, setCurrentTask] = useState(null)
  const [coachMessages, setCoachMessages] = useState([])
  const [progress, setProgress] = useState(null)
  const [skill, setSkill] = useState('')
  const [roadmap, setRoadmap] = useState(null)
  const [msg, setMsg] = useState('')
  const [route, setRoute] = useState(window.location.pathname || '/')

  useEffect(() => {
    // sync route with browser location
    const onPop = () => setRoute(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    // try to validate token on load and fetch profile
    (async () => {
      try {
        const res = await validateToken()
        if (res.user) {
          setUser(res.user)
          // fetch profile
          const api = await import('./api')
          const profileRes = await api.getProfile()
          if (profileRes && profileRes.profile) {
            setProfile(profileRes.profile)
            navigate('/dashboard')
          } else {
            navigate('/onboarding')
          }
          // fetch current task and coach message
          const t = await api.getCurrentTask().catch(() => ({}))
          if (t && t.task) setCurrentTask(t.task)
          const coach = await api.getCoachMessage().catch(() => ({}))
          if (coach && coach.messages) setCoachMessages(coach.messages)
          const progressRes = await api.getProgress().catch(() => ({}))
          if (progressRes) setProgress(progressRes)
    const progressRes2 = await api.getProgress().catch(() => ({}))
    if (progressRes2) setProgress(progressRes2)
        }
      } catch (e) {
        // ignore
      }
    })()
  }, [])

  async function handleRegister(e) {
    e.preventDefault()
    setMsg('')
    const res = await register(email, password)
    if (res.user) setUser(res.user)
    else setMsg(res.error || 'Register failed')
  }

  async function handleLogin(e) {
    e.preventDefault()
    setMsg('')
    const res = await login(email, password)
    if (res.user) setUser(res.user)
    else setMsg(res.error || 'Login failed')
  }

  async function handleGenerate(e) {
    e.preventDefault()
    setMsg('')
    if (!user) return setMsg('Please login or register first')
    // Use profile as input; allow overriding via skill/goal input if provided
    const goal = skill && skill.trim() ? skill.trim() : (profile && profile.learning_goal) || ''
    if (!goal) return setMsg('Please provide a learning goal in profile or in the input')
    const payload = {
      goal,
      current_level: profile ? profile.current_level : 'beginner',
      time_per_day: profile ? profile.time_per_day : 30,
      target_deadline: profile ? profile.target_deadline : null
    }
    const res = await (await import('./api')).generateRoadmapLLM(payload)
    if (res.roadmap) setRoadmap(res.roadmap)
    else setMsg(res.error || 'Failed to generate roadmap')
  }

  function navigate(path) {
    window.history.pushState({}, '', path)
    setRoute(path)
  }

  function doLogout() {
    logout()
    setUser(null)
    navigate('/')
  }

  async function handleSaveProfile(e) {
    e.preventDefault()
    setMsg('')
    // gather inputs from form with ids
    const learning_goal = document.getElementById('learning_goal').value
    const current_level = document.getElementById('current_level').value
    const time_per_day = Number(document.getElementById('time_per_day').value)
    const target_deadline = document.getElementById('target_deadline').value || null

    if (!learning_goal || !current_level || !time_per_day) return setMsg('Please fill required fields')

    const res = await (await import('./api')).saveProfile({ learning_goal, current_level, time_per_day, target_deadline })
    if (res.profile) {
      setProfile(res.profile)
      navigate('/dashboard')
      // fetch current task and coach message after onboarding
      const api = await import('./api')
      const t = await api.getCurrentTask().catch(() => ({}))
      if (t && t.task) setCurrentTask(t.task)
      const coach = await api.getCoachMessage().catch(() => ({}))
      if (coach && coach.messages) setCoachMessages(coach.messages)
    } else {
      setMsg(res.error || 'Failed to save profile')
    }
  }

  async function refreshCurrentTask() {
    const api = await import('./api')
    const t = await api.getCurrentTask().catch(() => ({}))
    if (t && t.task) setCurrentTask(t.task)
    else setCurrentTask(null)
  }

  async function handleCompleteTask() {
    if (!currentTask) return
    const api = await import('./api')
    const res = await api.completeTask(currentTask.id)
    if (res && res.completed) {
      // fetch coach message for completion
      const coach = await api.getCoachMessage({ event: 'completed', id: currentTask.id }).catch(() => ({}))
      if (coach && coach.messages) setCoachMessages(prev => [...prev, ...coach.messages])
      // update current task to next
      if (res.nextTaskId) {
        const next = await api.getCurrentTask().catch(() => ({}))
        if (next && next.task) setCurrentTask(next.task)
      } else {
        setCurrentTask(null)
      }
      // refresh progress after completion
  const progressAfterComplete = await api.getProgress().catch(() => ({}))
  if (progressAfterComplete) setProgress(progressAfterComplete)
    } else if (res && res.error) {
      setMsg(res.error)
    }
  }

  return (
    <div className="container">
      <h1>SkillMap AI (MVP)</h1>

      {/* Simple client-side routing */}
      {route === '/' && (
        <div className="card">
          <h2>Welcome</h2>
          <div className="row">
            <button onClick={() => navigate('/login')}>Login</button>
            <button onClick={() => navigate('/register')}>Register</button>
          </div>
        </div>
      )}

      {route === '/register' && (
        <section className="card">
          <h2>Register</h2>
          <form onSubmit={handleRegister}>
            <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="row">
              <button type="submit">Register</button>
              <button type="button" onClick={() => navigate('/login')}>Go to login</button>
            </div>
          </form>
        </section>
      )}

      {route === '/login' && (
        <section className="card">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="row">
              <button type="submit">Login</button>
              <button type="button" onClick={() => navigate('/register')}>Register</button>
            </div>
          </form>
        </section>
      )}

      {route === '/dashboard' && (
        <section className="card">
          <h2>Dashboard</h2>
          <div className="meta">{user ? `Logged in as ${user.email}` : 'Not logged in'}</div>
          {profile && (
            <div style={{ marginTop: 8 }}>
              <strong>Learning goal:</strong> {profile.learning_goal}
              <div><strong>Level:</strong> {profile.current_level}</div>
              <div><strong>Time per day:</strong> {profile.time_per_day} min</div>
              {profile.target_deadline && <div><strong>Target:</strong> {profile.target_deadline}</div>}
            </div>
          )}

          {progress && (
            <div style={{ marginTop: 12, padding: 10, background: '#fff', borderRadius: 6 }}>
              <div><strong>Current phase:</strong> {progress.current_phase_title || '—'}</div>
              <div><strong>Completed tasks:</strong> {progress.completed_tasks} / {progress.total_tasks}</div>
              <div><strong>Progress:</strong> {progress.progress_percent}%</div>
              {progress.daily_reminder && <div style={{ marginTop: 6, color: '#a00' }}>{progress.daily_reminder}</div>}
            </div>
          )}

          {/* Focus Mode */}
          <div style={{ marginTop: 12 }} className="card">
            <h3>Focus Mode</h3>
            {currentTask ? (
              <div>
                <div><strong>Phase:</strong> {currentTask.phase_title}</div>
                <div style={{ marginTop: 8 }}><strong>Task:</strong></div>
                <div style={{ padding: 12, background: '#f3f6fb', borderRadius: 6 }}>{currentTask.task_text}</div>
                <div style={{ marginTop: 8 }} className="row">
                  <button onClick={handleCompleteTask}>Mark as Completed</button>
                </div>
              </div>
            ) : (
              <div>No active task. You're done or generate a new roadmap.</div>
            )}

            {/* Coach chat area */}
            <div style={{ marginTop: 12 }}>
              <h4>Coach</h4>
              <div style={{ minHeight: 60, background: '#fff', padding: 8, borderRadius: 6 }}>
                {coachMessages.length === 0 && <div>The coach will share tips here.</div>}
                {coachMessages.map((m, i) => (
                  <div key={i} style={{ marginBottom: 6 }}><em>{m.text}</em></div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <button onClick={doLogout}>Logout</button>
          </div>

          <div style={{ marginTop: 12 }}>
            <h3>Create a roadmap</h3>
            <form onSubmit={handleGenerate}>
              <input placeholder="Skill to learn (e.g. React)" value={skill} onChange={(e) => setSkill(e.target.value)} />
              <div className="row">
                <button type="submit">Generate Roadmap</button>
              </div>
            </form>
          </div>

          {roadmap && (
            <div style={{ marginTop: 12 }}>
              <h4>Roadmap</h4>
              {/* roadmap expected format: { phases: [ { title, objective, tasks: [] } ] } */}
              {(roadmap.phases || []).map((phase, pi) => (
                <div key={pi} style={{ marginBottom: 12 }}>
                  <strong>{phase.title}</strong>
                  {phase.objective && <div style={{ fontStyle: 'italic' }}>{phase.objective}</div>}
                  <ol>
                    {(phase.tasks || []).map((t, ti) => (
                      <li key={ti}>{t}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {route === '/onboarding' && (
        <section className="card">
          <h2>Onboarding</h2>
          <form onSubmit={handleSaveProfile}>
            <label>Learning goal (what do you want to learn?)</label>
            <input id="learning_goal" placeholder="e.g. Become a frontend engineer" />

            <label>Current level</label>
            <select id="current_level" defaultValue="beginner">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <label>Time available per day (minutes)</label>
            <input id="time_per_day" type="number" placeholder="30" />

            <label>Target deadline (optional)</label>
            <input id="target_deadline" type="date" />

            <div className="row" style={{ marginTop: 8 }}>
              <button type="submit">Save profile</button>
            </div>
          </form>
        </section>
      )}

      {msg && <div className="error">{msg}</div>}
    </div>
  )
}
