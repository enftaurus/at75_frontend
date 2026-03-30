import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import BattleAmbient from './components/BattleAmbient'
import Dashboard from './components/Dashboard'
import LandingScreen from './components/LandingScreen'
import LoadingOverlay from './components/LoadingOverlay'
import LoginPanel from './components/LoginPanel'
import TributeEntry from './components/TributeEntry'
import ValarModal from './components/ValarModal'

const PHASES = {
  INTRO: 'intro',
  LANDING: 'landing',
  LOGIN: 'login',
  DASHBOARD: 'dashboard',
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')

function App() {
  const [phase, setPhase] = useState(PHASES.INTRO)
  const [showValarModal, setShowValarModal] = useState(false)
  const [htNo, setHtNo] = useState('')
  const [captchaImage, setCaptchaImage] = useState('')
  const [captcha, setCaptcha] = useState('')
  const [password, setPassword] = useState('')
  const [targetPercent, setTargetPercent] = useState(75)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [countdownStarted, setCountdownStarted] = useState(false)
  const [highAttendancePromptShown, setHighAttendancePromptShown] = useState(false)

  useEffect(() => {
    if (!countdownStarted) {
      return undefined
    }

    const timer = setTimeout(() => {
      setShowValarModal(false)
      setPhase(PHASES.LOGIN)
      setCountdownStarted(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [countdownStarted])

  const subjects = useMemo(() => {
    if (!analysis?.subjects || typeof analysis.subjects !== 'object') {
      return []
    }

    return Object.entries(analysis.subjects)
      .map(([name, data]) => ({
        name,
        percentage: Number(data?.percentage ?? 0),
        present: Number(data?.present ?? 0),
        totalClasses: Number(data?.total_classes ?? 0),
      }))
      .sort((a, b) => b.percentage - a.percentage)
  }, [analysis])

  const overallPercentage = Number(analysis?.overall?.percentage ?? 0)
  const overallPresent = Number(analysis?.overall?.present ?? 0)
  const overallTotalClasses = Number(analysis?.overall?.total_classes ?? 0)

  useEffect(() => {
    if (phase !== PHASES.DASHBOARD || highAttendancePromptShown) {
      return
    }

    if (overallPercentage > 85) {
      window.alert(
        'Get yourself a girl or guy, enjoy your life. What will you achieve with this much attendance? If looking for someone, contact Valyrian Minds 😉',
      )
      setHighAttendancePromptShown(true)
    }
  }, [phase, overallPercentage, highAttendancePromptShown])

  const handleStart = () => {
    setError('')
    setShowValarModal(true)
    setCountdownStarted(true)
  }

  const handleEnterTribute = () => {
    setPhase(PHASES.LANDING)
  }

  const handleGetCaptcha = async () => {
    if (!htNo.trim()) {
      setError('Please enter a Hall Ticket Number first.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setCaptcha('')
      setPassword('')
      setAnalysis(null)

      const response = await axios.get(`${API_BASE_URL}/captcha`, {
        params: { ht_no: htNo.trim() },
      })

      const encodedCaptcha = response.data?.captcha
      if (!encodedCaptcha) {
        setError('Could not load captcha. Try again.')
        return
      }

      setCaptchaImage(encodedCaptcha)
    } catch {
      setError('Failed to fetch captcha. Please check backend connection.')
    } finally {
      setLoading(false)
    }
  }

  const handleAnalyze = async () => {
    if (!htNo.trim() || !captcha.trim() || !password) {
      setError('Hall ticket, captcha, and password are required.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await axios.post(`${API_BASE_URL}/get_analysis`, null, {
        params: {
          ht_no: htNo.trim(),
          captcha: captcha.trim(),
          password,
        },
      })

      if (response.data?.error) {
        setError(response.data.error)
        return
      }

      setAnalysis(response.data)
      setHighAttendancePromptShown(false)
      setPhase(PHASES.DASHBOARD)
    } catch {
      setError('Login failed. Wrong captcha/password or backend error.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setPhase(PHASES.LOGIN)
    setCaptchaImage('')
    setCaptcha('')
    setPassword('')
    setError('')
    setAnalysis(null)
    setHighAttendancePromptShown(false)
    setTargetPercent(75)
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-app text-zinc-100">
      {phase !== PHASES.INTRO ? <BattleAmbient /> : null}
      {phase !== PHASES.INTRO ? (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(220,38,38,0.2),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(251,191,36,0.17),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(127,29,29,0.25),transparent_40%)]" />
      ) : null}
      {phase !== PHASES.INTRO ? <div className="flame-orb flame-orb-left" /> : null}
      {phase !== PHASES.INTRO ? <div className="flame-orb flame-orb-right" /> : null}

      {phase !== PHASES.INTRO ? (
        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-7">
          <div>
            <h1 className="font-display text-2xl text-amber-300 md:text-3xl">Attendance Calculator</h1>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-400 md:text-sm">
              Crafted by Valyrian Minds
            </p>
          </div>
          <span className="rounded-full border border-amber-400/40 bg-black/40 px-3 py-1 text-xs tracking-[0.2em] text-zinc-300 md:text-sm">
            RCB x Valyrian
          </span>
        </header>
      ) : null}

      {phase === PHASES.INTRO ? <TributeEntry onEnter={handleEnterTribute} /> : null}

      {phase === PHASES.LANDING ? <LandingScreen onStart={handleStart} /> : null}

      {phase === PHASES.LOGIN ? (
        <LoginPanel
          htNo={htNo}
          setHtNo={setHtNo}
          captchaImage={captchaImage}
          captcha={captcha}
          setCaptcha={setCaptcha}
          password={password}
          setPassword={setPassword}
          onGetCaptcha={handleGetCaptcha}
          onLogin={handleAnalyze}
          loading={loading}
          error={error}
        />
      ) : null}

      {phase === PHASES.DASHBOARD ? (
        <Dashboard
          overallPercentage={overallPercentage}
          overallPresent={overallPresent}
          overallTotalClasses={overallTotalClasses}
          subjects={subjects}
          targetPercent={targetPercent}
          setTargetPercent={setTargetPercent}
          onReset={handleReset}
        />
      ) : null}

      {phase !== PHASES.INTRO ? (
        <footer className="relative z-10 pb-8 text-center text-sm text-zinc-400">Hail RCB ❤️</footer>
      ) : null}

      <ValarModal open={showValarModal} />
      <LoadingOverlay open={loading} text="load ethedi jcb cup kottedi rcb" />
    </main>
  )
}

export default App
