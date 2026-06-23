import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus, Save, Loader2 } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const DEFAULT_PARS = [
  4,4,3,5,4,3,4,5,4,
  4,3,5,4,4,3,5,4,4,
  3,4,5,4,3,4,4,5,4,
]

interface HoleData { strokes: number; putts: number; par: number }

function scoreLabel(diff: number) {
  if (diff <= -2) return { text: 'Eagle', color: '#c99a18' }
  if (diff === -1) return { text: 'Birdie', color: '#2e7d5a' }
  if (diff === 0)  return { text: 'Par',   color: '#1a3a2a' }
  if (diff === 1)  return { text: 'Bogey', color: '#ea7c1e' }
  return { text: `+${diff}`, color: '#e53e3e' }
}

export default function ScoreLog() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [holeCount, setHoleCount] = useState<9|18|27>(18)
  const [currentHole, setCurrentHole] = useState(0)
  const [holes, setHoles] = useState<HoleData[]>(
    DEFAULT_PARS.map(par => ({ strokes: par, putts: 2, par }))
  )
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [step, setStep] = useState<'setup'|'play'|'review'>('setup')

  const playedHoles = holes.slice(0, holeCount)
  const totalStrokes = playedHoles.reduce((s, h) => s + h.strokes, 0)
  const totalPar = playedHoles.reduce((s, h) => s + h.par, 0)
  const scoreToPar = totalStrokes - totalPar
  const current = holes[currentHole]

  function adj(field: 'strokes'|'putts', delta: number) {
    setHoles(prev => {
      const next = [...prev]
      next[currentHole] = { ...next[currentHole], [field]: Math.max(1, next[currentHole][field] + delta) }
      return next
    })
  }

  async function saveRound() {
    if (!user) return
    setSaving(true)
    const { data: round, error } = await supabase
      .from('rounds')
      .insert({
        user_id: user.id,
        played_at: new Date().toISOString().split('T')[0],
        holes: holeCount,
        total_score: totalStrokes,
        total_putts: playedHoles.reduce((s, h) => s + h.putts, 0),
        notes: notes || null,
      })
      .select().single()
    if (!error && round) {
      await supabase.from('hole_scores').insert(
        playedHoles.map((h, i) => ({
          round_id: round.id, hole_number: i + 1,
          par: h.par, strokes: h.strokes, putts: h.putts,
        }))
      )
    }
    setSaving(false)
    navigate('/scores/history')
  }

  const diff = current.strokes - current.par
  const { text: scoreText, color: scoreColor } = scoreLabel(diff)

  /* ── Setup ─────────────────────────────────────────────────────── */
  if (step === 'setup') return (
    <>
      <TopBar title="New Round" showBack />
      <main className="page-scroll page-content">
        <div className="gt-card p-5">
          <p className="font-semibold text-turf-800 mb-4">How many holes?</p>
          <div className="flex gap-3">
            {([9, 18, 27] as const).map(n => (
              <button key={n} onClick={() => setHoleCount(n)}
                className={`flex-1 rounded-2xl py-5 transition-all duration-150
                  ${holeCount === n
                    ? 'bg-turf-700 text-white'
                    : 'bg-cream-100 text-turf-600 active:opacity-70'}`}
              >
                <span className="font-display font-bold text-3xl block">{n}</span>
                <span className="text-xs font-medium opacity-75 mt-0.5 block">holes</span>
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setStep('play')} className="btn-primary w-full">
          Start Round
        </button>
      </main>
    </>
  )

  /* ── Play ──────────────────────────────────────────────────────── */
  if (step === 'play') return (
    <>
      <TopBar
        title={`Hole ${currentHole + 1} / ${holeCount}`}
        showBack
        right={
          <button onClick={() => setStep('review')}
            className="text-turf-600 text-sm font-semibold
                       min-w-[44px] min-h-[44px] flex items-center justify-end
                       active:opacity-50 transition-opacity">
            Review
          </button>
        }
      />
      <main className="page-scroll page-content">

        {/* Progress dots */}
        <div className="flex gap-1 justify-center flex-wrap px-4">
          {Array.from({ length: holeCount }).map((_, i) => (
            <button key={i} onClick={() => setCurrentHole(i)}
              className="rounded-full transition-all duration-150 active:opacity-60"
              style={{
                width: i === currentHole ? 20 : 8,
                height: 8,
                background: i === currentHole ? '#1a3a2a' : '#d5e0d7',
              }}
            />
          ))}
        </div>

        {/* Score display */}
        <div className="gt-card p-5 text-center">
          <p className="section-label mb-1">Par {current.par}</p>
          <p className="font-display font-bold text-turf-800 leading-none"
            style={{ fontSize: 72 }}>
            {current.strokes}
          </p>
          <p className="text-base font-semibold mt-1" style={{ color: scoreColor }}>
            {scoreText}
          </p>
        </div>

        {/* Strokes stepper */}
        <div className="gt-card p-4">
          <p className="section-label text-center mb-3">Strokes</p>
          <div className="flex items-center justify-between">
            <button onClick={() => adj('strokes', -1)}
              className="bg-cream-100 rounded-2xl flex items-center justify-center
                         active:bg-cream-200 transition-colors"
              style={{ width: 64, height: 64 }}>
              <Minus size={24} className="text-turf-700" />
            </button>
            <span className="font-display font-bold text-turf-800" style={{ fontSize: 52 }}>
              {current.strokes}
            </span>
            <button onClick={() => adj('strokes', +1)}
              className="bg-turf-700 rounded-2xl flex items-center justify-center
                         active:bg-turf-800 transition-colors"
              style={{ width: 64, height: 64 }}>
              <Plus size={24} className="text-white" />
            </button>
          </div>
        </div>

        {/* Putts stepper */}
        <div className="gt-card p-4">
          <p className="section-label text-center mb-3">Putts</p>
          <div className="flex items-center justify-between">
            <button onClick={() => adj('putts', -1)}
              className="bg-cream-100 rounded-2xl flex items-center justify-center
                         active:bg-cream-200 transition-colors"
              style={{ width: 64, height: 64 }}>
              <Minus size={24} className="text-turf-700" />
            </button>
            <span className="font-display font-bold text-turf-800" style={{ fontSize: 52 }}>
              {current.putts}
            </span>
            <button onClick={() => adj('putts', +1)}
              className="bg-turf-700 rounded-2xl flex items-center justify-center
                         active:bg-turf-800 transition-colors"
              style={{ width: 64, height: 64 }}>
              <Plus size={24} className="text-white" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentHole(h => Math.max(0, h - 1))}
            disabled={currentHole === 0}
            className="btn-outline flex-1 disabled:opacity-30"
          >← Prev</button>
          {currentHole < holeCount - 1 ? (
            <button onClick={() => setCurrentHole(h => h + 1)} className="btn-primary flex-1">
              Next →
            </button>
          ) : (
            <button onClick={() => setStep('review')} className="btn-gold flex-1">
              Review
            </button>
          )}
        </div>
      </main>
    </>
  )

  /* ── Review ────────────────────────────────────────────────────── */
  return (
    <>
      <TopBar title="Review Round" showBack />
      <main className="page-scroll page-content">
        {/* Summary */}
        <div className="gt-card bg-turf-700 text-white p-5 text-center">
          <p className="section-label text-turf-300 mb-1">Total Score</p>
          <p className="font-display font-bold text-white" style={{ fontSize: 64 }}>
            {totalStrokes}
          </p>
          <p className="text-lg font-semibold mt-1"
            style={{ color: scoreToPar > 0 ? '#fbbf24' : '#6ee7b7' }}>
            {scoreToPar === 0 ? 'Even par' : scoreToPar > 0 ? `+${scoreToPar}` : scoreToPar}
            <span className="text-turf-300 text-sm font-normal ml-1">({holeCount} holes)</span>
          </p>
        </div>

        {/* Scorecard table */}
        <div className="gt-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cream-100 border-b border-cream-200">
                <th className="py-2.5 px-3 text-left text-[11px] font-semibold text-turf-500 uppercase tracking-wide">Hole</th>
                <th className="py-2.5 px-3 text-center text-[11px] font-semibold text-turf-500 uppercase tracking-wide">Par</th>
                <th className="py-2.5 px-3 text-center text-[11px] font-semibold text-turf-500 uppercase tracking-wide">Score</th>
                <th className="py-2.5 px-3 text-center text-[11px] font-semibold text-turf-500 uppercase tracking-wide">+/-</th>
              </tr>
            </thead>
            <tbody>
              {holes.slice(0, holeCount).map((h, i) => {
                const d = h.strokes - h.par
                const { color } = scoreLabel(d)
                return (
                  <tr key={i} className={i % 2 === 0 ? '' : 'bg-cream-50'}>
                    <td className="py-2.5 px-3 font-semibold text-turf-700">{i + 1}</td>
                    <td className="py-2.5 px-3 text-center text-turf-400">{h.par}</td>
                    <td className="py-2.5 px-3 text-center font-bold text-turf-800">{h.strokes}</td>
                    <td className="py-2.5 px-3 text-center font-semibold" style={{ color }}>
                      {d === 0 ? 'E' : d > 0 ? `+${d}` : d}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div>
          <label className="section-label block mb-1.5">Notes (optional)</label>
          <input type="text" className="gt-input" placeholder="How'd it go?"
            value={notes} onChange={e => setNotes(e.target.value)} />
        </div>

        <div className="flex gap-3">
          <button onClick={() => setStep('play')} className="btn-outline flex-1">← Edit</button>
          <button onClick={saveRound} disabled={saving} className="btn-primary flex-1">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <><Save size={16} /> Save</>}
          </button>
        </div>
      </main>
    </>
  )
}
