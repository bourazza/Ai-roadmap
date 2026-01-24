import React, { useState, useEffect } from 'react'
import { register, login, validateToken, logout } from './api'
import { Navigation } from './Navigation'
import './ui-rules.js'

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

  function detectMobile() {
    return window.innerWidth < 768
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
    <div className="app-layout">
      {user && !route.includes('/onboarding') && !route.includes('/login') && !route.includes('/register') && route !== '/' && (
        <Navigation 
          currentRoute={route} 
          onNavigate={navigate} 
          isMobile={detectMobile()} 
        />
      )}
      
      <main className="main-content">
        <div className="container screen">
          <h1>SkillMap AI</h1>
          <div className="subtitle">Your personalized learning journey starts here</div>

      {/* Simple client-side routing */}
      {route === '/' && (
        <div className="card">
          <h2>Welcome Back</h2>
          <div className="row">
            <button onClick={() => navigate('/login')}>Login</button>
            <button className="link-button" onClick={() => navigate('/register')}>Register</button>
          </div>
        </div>
      )}

      {route === '/register' && (
        <section className="card">
          <h2>Create Account</h2>
          <form onSubmit={handleRegister}>
            <div>
              <label>Email</label>
              <input placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label>Password</label>
              <input placeholder="••••••" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit">Create Account</button>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button type="button" className="link-button" onClick={() => navigate('/login')}>Already have an account? Sign in</button>
            </div>
          </form>
        </section>
      )}

      {route === '/login' && (
        <section className="card">
          <h2>Welcome Back</h2>
          <form onSubmit={handleLogin}>
            <div>
              <label>Email</label>
              <input placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label>Password</label>
              <input placeholder="••••••" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit">Login</button>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button type="button" className="link-button" onClick={() => navigate('/register')}>Don't have an account? Sign up</button>
            </div>
          </form>
        </section>
      )}

      {route === '/dashboard' && (
        <div>
          <div className="welcome-header">
            <div>
              <h1 style={{ textAlign: 'left', marginBottom: 0, fontSize: '1.5rem' }}>Welcome back, {user?.email?.split('@')[0] || 'User'}!</h1>
              <div className="subtitle" style={{ textAlign: 'left', marginBottom: 0 }}>Track your learning progress</div>
            </div>
            <button className="logout-btn" onClick={doLogout}>↗ Logout</button>
          </div>

          <div className="progress-section">
            <h3>Overall Progress</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span>Completion</span>
              <span>{progress?.progress_percent || 0}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress?.progress_percent || 0}%` }}></div>
            </div>
          </div>

          <div className="row" style={{ gap: '1rem', alignItems: 'stretch' }}>
            {currentTask && (
              <div className="current-phase" style={{ flex: 1 }}>
                <h3>📈 Current Phase</h3>
                <h2>{currentTask.phase_title}</h2>
                <p>Build a strong foundation in core concepts</p>
              </div>
            )}
            
            <div className="active-task" style={{ flex: 1 }}>
              <h3>🎯 Active Task</h3>
              {currentTask ? (
                <div>
                  <h2>Learn the fundamentals</h2>
                  <p>{currentTask.task_text}</p>
                  <button onClick={handleCompleteTask} style={{ marginTop: '1rem' }}>Mark as Completed</button>
                </div>
              ) : (
                <div>
                  <h2>No active task</h2>
                  <p>Generate a new roadmap to get started</p>
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', margin: '2rem 0' }}>
            <button onClick={() => navigate('/roadmap')}>View Full Roadmap</button>
          </div>

          <div className="card">
            <h3>Create a roadmap</h3>
            <form onSubmit={handleGenerate}>
              <div>
                <label>What do you want to learn?</label>
                <input placeholder="e.g., Web Development, Data Science, UI/UX Design" value={skill} onChange={(e) => setSkill(e.target.value)} />
              </div>
              <button type="submit">Generate My Roadmap</button>
            </form>
          </div>

          {roadmap && (
            <div className="card" style={{ marginTop: '1rem' }}>
              <h4>Generated Roadmap</h4>
              {(roadmap.checkpoints || []).map((checkpoint, ci) => (
                <div key={ci} style={{ marginBottom: '1.5rem' }}>
                  <strong>{checkpoint.title}</strong>
                  {checkpoint.objective && <div style={{ fontStyle: 'italic', color: '#6b7280', marginBottom: '0.5rem' }}>{checkpoint.objective}</div>}
                  {checkpoint.estimated_days && <div style={{ fontSize: '0.9em', color: '#666' }}>Estimated: {checkpoint.estimated_days} days</div>}
                  <div style={{ marginTop: '0.5rem' }}>
                    {(checkpoint.subtasks || []).map((subtask, si) => (
                      <div key={si} style={{ padding: '0.5rem', background: '#f8f9fb', borderRadius: '8px', marginBottom: '0.5rem' }}>
                        <strong>{subtask.title}:</strong> {subtask.description}
                        {subtask.estimated_minutes && <span style={{ fontSize: '0.8em', color: '#888' }}> ({subtask.estimated_minutes} min)</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {route === '/onboarding' && (
        <section className="card">
          <h2>Let's Build Your Learning Path</h2>
          <div className="subtitle" style={{ textAlign: 'left' }}>Tell us about your learning goals</div>
          <form onSubmit={handleSaveProfile}>
            <div>
              <label>What do you want to learn?</label>
              <input id="learning_goal" placeholder="e.g., Web Development, Data Science, UI/UX Design" />
            </div>

            <div>
              <label>Current Level</label>
              <select id="current_level" defaultValue="beginner">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label>Time Available Per Day (hours)</label>
              <input id="time_per_day" type="number" placeholder="2" min="1" max="12" />
            </div>

            <div>
              <label>Target Deadline (Optional)</label>
              <input id="target_deadline" type="date" placeholder="mm/dd/yyyy" />
            </div>

            <button type="submit">Generate My Roadmap</button>
          </form>
        </section>
      )}

      {route === '/roadmap' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <button className="back-button" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>
            <button className="focus-mode-btn">🎯 Focus Mode</button>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>UX/UI Roadmap</h1>
            <span>{progress?.progress_percent || 0}%</span>
          </div>
          <div className="progress-bar" style={{ marginBottom: '2rem' }}>
            <div className="progress-fill" style={{ width: `${progress?.progress_percent || 0}%` }}></div>
          </div>

          {roadmap && (roadmap.checkpoints || []).map((checkpoint, ci) => (
            <div key={ci} className={`roadmap-phase ${ci === 0 ? 'active' : ''}`}>
              <h3>Phase {checkpoint.id}: {checkpoint.title}</h3>
              <p>{checkpoint.objective}</p>
              
              {(checkpoint.subtasks || []).map((subtask, si) => (
                <div key={si} className="task-item">
                  <div className="task-checkbox"></div>
                  <div className="task-content">
                    <h4>{subtask.title}</h4>
                    <p>{subtask.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {msg && <div className="error">{msg}</div>}
        </div>
      </main>
    </div>
  )
}
