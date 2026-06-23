import { Routes, Route, Link } from 'react-router-dom'
import { PlusCircle, Clock } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import ScoreLog from './ScoreLog'
import ScoreHistory from './ScoreHistory'
import { useAuth } from '../context/AuthContext'

function ScoresHome() {
  const { user } = useAuth()

  if (!user) {
    return (
      <>
        <TopBar title="Scores" />
        {/* Use a plain main — PageWrapper's space-y breaks flex centering */}
        <main className="page-scroll flex flex-col items-center justify-center text-center px-8">
          <span className="text-5xl mb-4 select-none">🏌️</span>
          <p className="font-display font-bold text-turf-800 text-xl mb-1">Track Your Game</p>
          <p className="text-turf-400 text-sm mb-8 leading-relaxed max-w-xs">
            Log hole-by-hole scores and watch your game improve over time.
          </p>
          <Link to="/auth" className="btn-primary w-full max-w-xs">
            Log In to Get Started
          </Link>
        </main>
      </>
    )
  }

  return (
    <>
      <TopBar title="Scores" />
      <main className="page-scroll page-content">
        <Link
          to="/scores/log"
          className="gt-card bg-turf-700 text-white flex items-center gap-4 p-4
                     active:opacity-80 transition-opacity"
        >
          <div className="icon-box-lg bg-white/15">
            <PlusCircle size={22} className="text-gold-300" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-base">Log a New Round</p>
            <p className="text-turf-200 text-sm">Enter scores hole by hole</p>
          </div>
          <span className="opacity-40 text-xl">›</span>
        </Link>

        <Link
          to="/scores/history"
          className="gt-card flex items-center gap-4 p-4
                     active:opacity-75 transition-opacity"
        >
          <div className="icon-box-lg bg-turf-50">
            <Clock size={22} className="text-turf-600" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-turf-800 text-base">Score History</p>
            <p className="text-turf-400 text-sm">View all past rounds</p>
          </div>
          <span className="text-turf-300 text-xl">›</span>
        </Link>
      </main>
    </>
  )
}

export default function Scores() {
  return (
    <Routes>
      <Route index element={<ScoresHome />} />
      <Route path="log" element={<ScoreLog />} />
      <Route path="history" element={<ScoreHistory />} />
    </Routes>
  )
}
