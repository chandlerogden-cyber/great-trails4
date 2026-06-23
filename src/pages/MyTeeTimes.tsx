import { useEffect, useState } from 'react'
import { Plus, Trash2, Loader2 } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { supabase, TeeTime } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function fmtDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2,'0')} ${h >= 12 ? 'PM' : 'AM'}`
}

export default function MyTeeTimes() {
  const { user } = useAuth()
  const [items, setItems] = useState<TeeTime[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('08:00')
  const [players, setPlayers] = useState(1)
  const [holes, setHoles] = useState(18)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!user) return
    supabase.from('tee_times').select('*').eq('user_id', user.id)
      .order('tee_date', { ascending: true })
      .then(({ data }) => { setItems(data ?? []); setLoading(false) })
  }, [user])

  async function add() {
    if (!user || !date) return
    setSaving(true)
    const { data } = await supabase.from('tee_times')
      .insert({ user_id: user.id, tee_date: date, tee_time: time, players, holes, notes: notes || null })
      .select().single()
    if (data) setItems(prev => [...prev, data].sort((a,b) => a.tee_date.localeCompare(b.tee_date)))
    setSaving(false)
    setShowForm(false)
    setDate(''); setNotes('')
  }

  async function del(id: string) {
    await supabase.from('tee_times').delete().eq('id', id)
    setItems(prev => prev.filter(t => t.id !== id))
  }

  if (!user) return (
    <>
      <TopBar title="My Tee Times" showBack />
      <main className="page-scroll flex flex-col items-center justify-center text-center px-8">
        <span className="text-5xl mb-4">📅</span>
        <p className="font-semibold text-turf-700 text-lg mb-1">Log your tee times</p>
        <p className="text-turf-400 text-sm mb-6">Sign in to track upcoming rounds.</p>
        <Link to="/auth" className="btn-primary w-full max-w-xs">Log In</Link>
      </main>
    </>
  )

  return (
    <>
      <TopBar
        title="My Tee Times"
        showBack
        right={
          <button
            onClick={() => setShowForm(f => !f)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-end
                       text-turf-700 active:opacity-50 transition-opacity"
            aria-label="Add tee time"
          >
            <Plus size={22} strokeWidth={2} />
          </button>
        }
      />
      <main className="page-scroll page-content">

        {/* Add form */}
        {showForm && (
          <div className="gt-card p-4 space-y-3">
            <p className="font-semibold text-turf-800">Log a Tee Time</p>
            <div>
              <label className="section-label block mb-1.5">Date</label>
              <input type="date" className="gt-input" value={date}
                onChange={e => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]} />
            </div>
            <div>
              <label className="section-label block mb-1.5">Tee Time</label>
              <input type="time" className="gt-input" value={time} onChange={e => setTime(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="section-label block mb-1.5">Players</label>
                <select className="gt-input" value={players} onChange={e => setPlayers(+e.target.value)}>
                  {[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="section-label block mb-1.5">Holes</label>
                <select className="gt-input" value={holes} onChange={e => setHoles(+e.target.value)}>
                  <option value={9}>9</option>
                  <option value={18}>18</option>
                  <option value={27}>27</option>
                </select>
              </div>
            </div>
            <div>
              <label className="section-label block mb-1.5">Notes</label>
              <input type="text" className="gt-input" placeholder="Optional note…"
                value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowForm(false)} className="btn-outline flex-1">Cancel</button>
              <button onClick={add} disabled={!date || saving} className="btn-primary flex-1">
                {saving ? <Loader2 size={16} className="animate-spin" /> : 'Save'}
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-turf-200 border-t-turf-600 rounded-full animate-spin" />
          </div>
        )}

        {/* Empty */}
        {!loading && items.length === 0 && !showForm && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">📅</span>
            <p className="font-semibold text-turf-700 text-lg mb-1">No tee times yet</p>
            <p className="text-turf-400 text-sm mb-6">Tap + to log your next round</p>
            <button onClick={() => setShowForm(true)} className="btn-primary">Add Tee Time</button>
          </div>
        )}

        {/* List */}
        {!loading && items.length > 0 && (
          <div className="space-y-2">
            {items.map(t => {
              const d = new Date(t.tee_date + 'T00:00:00')
              return (
                <div key={t.id} className="gt-card flex items-center gap-3 p-4">
                  <div className="flex flex-col items-center justify-center bg-turf-50 rounded-xl flex-shrink-0"
                    style={{ width: 48, height: 52 }}>
                    <p className="text-[10px] font-semibold text-turf-400 uppercase">
                      {d.toLocaleDateString('en-US', { month: 'short' })}
                    </p>
                    <p className="font-display font-bold text-turf-800 text-xl leading-none">{d.getDate()}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-turf-800 text-sm">{fmtDate(t.tee_date)}</p>
                    <p className="text-turf-400 text-xs mt-0.5">
                      {fmtTime(t.tee_time)} · {t.players}p · {t.holes} holes
                    </p>
                    {t.notes && <p className="text-turf-300 text-xs mt-0.5 truncate">{t.notes}</p>}
                  </div>
                  <button onClick={() => del(t.id)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center
                               text-red-300 active:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </>
  )
}
