import { useEffect, useState } from 'react'
import { TopBar } from '../components/layout/TopBar'
import { useAuth } from '../context/AuthContext'
import { supabase, Round } from '../lib/supabase'
import { Link } from 'react-router-dom'

export default function ScoreHistory() {
  const { user } = useAuth()
  const [rounds, setRounds] = useState<Round[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    supabase.from('rounds').select('*').eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .then(({ data }) => { setRounds(data ?? []); setLoading(false) })
  }, [user])

  const best = rounds.length ? Math.min(...rounds.map(r => r.total_score)) : null
  const avg  = rounds.length ? Math.round(rounds.reduce((s, r) => s + r.total_score, 0) / rounds.length) : null

  return (
    <>
      <TopBar title="Score History" showBack />
      <main className="page-scroll page-content">

        {/* Stats row */}
        {rounds.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Rounds', value: rounds.length },
              { label: 'Best',   value: best },
              { label: 'Avg',    value: avg },
            ].map(({ label, value }) => (
              <div key={label} className="gt-card p-3 text-center">
                <p className="section-label mb-0.5">{label}</p>
                <p className="font-display font-bold text-turf-800 text-2xl">{value ?? '—'}</p>
              </div>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-turf-200 border-t-turf-600 rounded-full animate-spin" />
          </div>
        )}

        {/* Empty */}
        {!loading && rounds.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">📊</span>
            <p className="font-semibold text-turf-700 text-lg mb-1">No rounds yet</p>
            <p className="text-turf-400 text-sm mb-6">Log your first round to get started</p>
            <Link to="/scores/log" className="btn-primary">Log a Round</Link>
          </div>
        )}

        {/* Rounds list */}
        {!loading && rounds.length > 0 && (
          <div className="space-y-2">
            {rounds.map((r) => {
              const d = new Date(r.played_at + 'T00:00:00')
              const mon = d.toLocaleDateString('en-US', { month: 'short' })
              const day = d.getDate()
              const weekday = d.toLocaleDateString('en-US', { weekday: 'short' })
              return (
                <div key={r.id} className="gt-card flex items-center gap-3 p-4">
                  <div className="flex flex-col items-center justify-center bg-turf-50 rounded-xl flex-shrink-0"
                    style={{ width: 48, height: 52 }}>
                    <p className="text-[10px] font-semibold text-turf-400 uppercase">{mon}</p>
                    <p className="font-display font-bold text-turf-800 text-xl leading-none">{day}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-turf-800 text-sm">
                      {weekday}, {mon} {day}
                    </p>
                    <p className="text-turf-400 text-xs mt-0.5">
                      {r.holes} holes{r.notes ? ` · ${r.notes}` : ''}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-display font-bold text-turf-800 text-2xl">{r.total_score}</p>
                    {r.total_putts != null && (
                      <p className="text-turf-400 text-xs">{r.total_putts} putts</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </>
  )
}
