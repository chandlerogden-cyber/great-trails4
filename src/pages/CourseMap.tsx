import { useState, useRef, useCallback, TouchEvent } from 'react'
import { ChevronLeft, ChevronRight, Map, ListOrdered, Lightbulb, BarChart2, ExternalLink, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '../components/layout/TopBar'
import {
  NINES, TEE_COLORS, TeeColor, COURSE_MAP_IMAGE, PAR_META,
} from '../lib/courseMapData'

// ─── Types ──────────────────────────────────────────────────────────────────
type ViewMode = 'scorecard' | 'map'

// ─── Main component ──────────────────────────────────────────────────────────
export default function CourseMap() {
  const [nineIdx, setNineIdx]     = useState(0)
  const [holeIdx, setHoleIdx]     = useState(0)
  const [tee, setTee]             = useState<TeeColor>('white')
  const [view, setView]           = useState<ViewMode>('scorecard')
  const holeScrollRef             = useRef<HTMLDivElement>(null)

  const nine = NINES[nineIdx]
  const hole = nine.holes[holeIdx]

  // When switching nine, reset to hole 0 and scroll list back
  function changeNine(idx: number) {
    setNineIdx(idx)
    setHoleIdx(0)
    requestAnimationFrame(() => {
      holeScrollRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
    })
  }

  // Navigate to adjacent hole, wrapping across nines
  function prevHole() {
    if (holeIdx > 0) {
      const next = holeIdx - 1
      setHoleIdx(next)
      scrollHoleIntoView(next)
    } else if (nineIdx > 0) {
      const ni = nineIdx - 1
      setNineIdx(ni)
      const nextHI = NINES[ni].holes.length - 1
      setHoleIdx(nextHI)
      requestAnimationFrame(() => {
        holeScrollRef.current?.scrollTo({ left: 9999, behavior: 'smooth' })
      })
    }
  }

  function nextHole() {
    if (holeIdx < nine.holes.length - 1) {
      const next = holeIdx + 1
      setHoleIdx(next)
      scrollHoleIntoView(next)
    } else if (nineIdx < NINES.length - 1) {
      const ni = nineIdx + 1
      setNineIdx(ni)
      setHoleIdx(0)
      requestAnimationFrame(() => {
        holeScrollRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
      })
    }
  }

  function selectHole(idx: number) {
    setHoleIdx(idx)
    scrollHoleIntoView(idx)
  }

  function scrollHoleIntoView(idx: number) {
    requestAnimationFrame(() => {
      const container = holeScrollRef.current
      if (!container) return
      const btn = container.children[idx] as HTMLElement
      if (!btn) return
      const btnLeft  = btn.offsetLeft
      const btnWidth = btn.offsetWidth
      const cWidth   = container.offsetWidth
      const target   = btnLeft - cWidth / 2 + btnWidth / 2
      container.scrollTo({ left: target, behavior: 'smooth' })
    })
  }

  const isFirst = nineIdx === 0 && holeIdx === 0
  const isLast  = nineIdx === NINES.length - 1 && holeIdx === nine.holes.length - 1

  return (
    <div className="flex flex-col" style={{ height: '100dvh' }}>
      <TopBar title="Course Map" showBack />

      {/* ── Tab bar ─────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-cream-200 px-4 pt-2 pb-0 flex-shrink-0">
        <div className="flex">
          {(['scorecard', 'map'] as ViewMode[]).map(v => (
            <button key={v} onClick={() => setView(v)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold
                         transition-colors duration-100 relative"
              style={{ color: view === v ? '#1a3a2a' : '#9db4a0' }}>
              {v === 'scorecard' ? <ListOrdered size={15} /> : <Map size={15} />}
              {v === 'scorecard' ? 'Scorecard' : 'Course Map'}
              {view === v && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-turf-700" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-hidden">
        {view === 'scorecard'
          ? <ScorecardView
              nineIdx={nineIdx} changeNine={changeNine}
              holeIdx={holeIdx} selectHole={selectHole}
              tee={tee} setTee={setTee}
              holeScrollRef={holeScrollRef}
              nine={nine} hole={hole}
              prevHole={prevHole} nextHole={nextHole}
              isFirst={isFirst} isLast={isLast}
            />
          : <MapView />
        }
      </div>
    </div>
  )
}

// ─── Scorecard View ──────────────────────────────────────────────────────────
function ScorecardView({
  nineIdx, changeNine,
  holeIdx, selectHole,
  tee, setTee,
  holeScrollRef,
  nine, hole,
  prevHole, nextHole,
  isFirst, isLast,
}: {
  nineIdx: number; changeNine: (i: number) => void
  holeIdx: number; selectHole: (i: number) => void
  tee: TeeColor; setTee: (t: TeeColor) => void
  holeScrollRef: React.RefObject<HTMLDivElement>
  nine: typeof NINES[0]; hole: typeof NINES[0]['holes'][0]
  prevHole: () => void; nextHole: () => void
  isFirst: boolean; isLast: boolean
}) {
  const navigate  = useNavigate()
  const pm        = PAR_META[hole.par]
  const yardage   = hole.yardages[tee]
  const teeInfo   = TEE_COLORS.find(t => t.key === tee)!

  const [showScorecard, setShowScorecard] = useState(false)

  return (
    <div className="h-full overflow-y-auto" style={{ WebkitOverflowScrolling: 'touch' as const, paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}>

      {/* ── Nine selector ─────────────────────────────────────────── */}
      <div className="px-4 pt-4 pb-0">
        <div className="flex gap-1.5 bg-cream-100 p-1 rounded-2xl">
          {NINES.map((n, i) => (
            <button key={n.id} onClick={() => changeNine(i)}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
              style={{
                background: nineIdx === i ? '#1a3a2a' : 'transparent',
                color: nineIdx === i ? '#fff' : '#6b7280',
              }}>
              {n.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* ── Hole selector strip ───────────────────────────────────── */}
      <div className="mt-3 pb-0">
        <div
          ref={holeScrollRef}
          className="flex gap-2 overflow-x-auto px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' as const }}
        >
          {nine.holes.map((h, i) => {
            const active = i === holeIdx
            const pm2 = PAR_META[h.par]
            return (
              <button key={h.hole} onClick={() => selectHole(i)}
                className="flex-shrink-0 flex flex-col items-center justify-center rounded-2xl
                           transition-all duration-150 active:opacity-70"
                style={{
                  width: 52, minHeight: 62,
                  background: active ? '#1a3a2a' : pm2.bg,
                  border: active ? '2px solid #1a3a2a' : '2px solid transparent',
                }}>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.05em',
                               color: active ? '#c99a18' : '#6b7280' }}>
                  {h.hole}
                </span>
                <span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1, fontFamily: 'Georgia,serif',
                               color: active ? '#fff' : pm2.text }}>
                  {h.par}
                </span>
                <span style={{ fontSize: 9, color: active ? '#9db4a0' : '#9ca3af' }}>
                  par
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Hole detail card ──────────────────────────────────────── */}
      <div className="px-4 mt-3">
        <div className="gt-card overflow-hidden">

          {/* Header row */}
          <div className="flex items-stretch" style={{ background: '#1a3a2a' }}>
            {/* Prev button */}
            <button onClick={prevHole} disabled={isFirst}
              className="flex items-center justify-center px-3 active:opacity-50
                         transition-opacity disabled:opacity-20"
              style={{ minWidth: 44 }}>
              <ChevronLeft size={20} color="#9db4a0" />
            </button>

            {/* Title */}
            <div className="flex-1 py-3 text-center">
              <p style={{ color: '#c99a18', fontSize: 10, fontWeight: 700,
                          letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                {nine.label}
              </p>
              <p style={{ color: '#fff', fontFamily: 'Georgia,serif',
                          fontWeight: 800, fontSize: 26, lineHeight: 1.1 }}>
                Hole {hole.hole}
              </p>
            </div>

            {/* Par / Hdcp badges */}
            <div className="flex items-center gap-2 pr-3">
              <div className="text-center rounded-xl px-2 py-1"
                style={{ background: pm.bg }}>
                <p style={{ fontSize: 9, fontWeight: 700, color: pm.text,
                            textTransform: 'uppercase', letterSpacing: '0.08em' }}>Par</p>
                <p style={{ fontFamily: 'Georgia,serif', fontWeight: 800,
                            fontSize: 22, color: pm.text, lineHeight: 1 }}>{hole.par}</p>
              </div>
              <div className="text-center rounded-xl px-2 py-1 bg-white/10">
                <p style={{ fontSize: 9, fontWeight: 700, color: '#9db4a0',
                            textTransform: 'uppercase', letterSpacing: '0.08em' }}>Hdcp</p>
                <p style={{ fontFamily: 'Georgia,serif', fontWeight: 800,
                            fontSize: 22, color: '#fff', lineHeight: 1 }}>{hole.handicap}</p>
              </div>
            </div>

            {/* Next button */}
            <button onClick={nextHole} disabled={isLast}
              className="flex items-center justify-center px-3 active:opacity-50
                         transition-opacity disabled:opacity-20"
              style={{ minWidth: 44 }}>
              <ChevronRight size={20} color="#9db4a0" />
            </button>
          </div>

          {/* Tee selector */}
          <div className="flex border-b border-cream-100">
            {TEE_COLORS.map(tc => {
              const active = tee === tc.key
              return (
                <button key={tc.key} onClick={() => setTee(tc.key)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5
                             transition-all duration-100 relative"
                  style={{ opacity: active ? 1 : 0.45 }}>
                  {/* Color dot */}
                  <span className="rounded-full flex-shrink-0"
                    style={{ width: 8, height: 8, background: tc.dot,
                             border: tc.key === 'white' ? '1.5px solid #cbd5e1' : 'none' }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: active ? '#1a3a2a' : '#6b7280' }}>
                    {tc.label}
                  </span>
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ background: tc.dot === '#cbd5e1' ? '#1a3a2a' : tc.dot }} />
                  )}
                </button>
              )
            })}
          </div>

          {/* Big yardage */}
          <div className="pt-4 pb-3 text-center border-b border-cream-100">
            <p style={{ fontSize: 10, fontWeight: 700, color: '#9db4a0',
                        letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              Yardage
            </p>
            <p style={{ fontFamily: 'Georgia,serif', fontWeight: 800, fontSize: 72,
                        lineHeight: 1, color: '#1a3a2a', marginTop: 2 }}>
              {yardage}
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className="rounded-full"
                style={{ width: 8, height: 8, background: teeInfo.dot,
                         border: tee === 'white' ? '1.5px solid #cbd5e1' : 'none' }} />
              <p style={{ color: '#6b7280', fontSize: 13 }}>
                yards from {teeInfo.label} tees
              </p>
            </div>
          </div>

          {/* All tees comparison */}
          <div className="p-4 border-b border-cream-100">
            <div className="grid grid-cols-4 gap-2">
              {TEE_COLORS.map(tc => {
                const active = tee === tc.key
                return (
                  <button key={tc.key} onClick={() => setTee(tc.key)}
                    className="rounded-xl p-2.5 text-center transition-all duration-100 active:opacity-75"
                    style={{
                      background: active ? '#1a3a2a' : '#f8f9fa',
                      border: `2px solid ${active ? '#1a3a2a' : 'transparent'}`,
                    }}>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <span className="rounded-full"
                        style={{ width: 6, height: 6, background: tc.dot,
                                 border: tc.key === 'white' ? '1px solid #cbd5e1' : 'none' }} />
                      <span style={{ fontSize: 10, fontWeight: 700,
                                     color: active ? '#c99a18' : '#6b7280' }}>
                        {tc.label}
                      </span>
                    </div>
                    <p style={{ fontSize: 16, fontWeight: 800,
                                color: active ? '#fff' : '#1a3a2a', lineHeight: 1 }}>
                      {hole.yardages[tc.key]}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Playing tip */}
          <div className="p-4 border-b border-cream-100"
            style={{ background: '#f8fdf9' }}>
            <div className="flex items-start gap-2.5">
              <Lightbulb size={15} style={{ color: '#c99a18', flexShrink: 0, marginTop: 1 }} />
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#c99a18',
                            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 3 }}>
                  Playing Tip
                </p>
                <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.55 }}>
                  {hole.tip}
                </p>
              </div>
            </div>
          </div>

          {/* Log Score button */}
          <div className="p-4">
            <button
              onClick={() => navigate('/scores/log')}
              className="w-full flex items-center justify-center gap-2 rounded-2xl
                         active:opacity-75 transition-opacity"
              style={{ background: '#1a3a2a', color: '#fff', minHeight: 50,
                       fontSize: 15, fontWeight: 600 }}>
              <BarChart2 size={18} />
              Log Score for This Round
            </button>
          </div>
        </div>
      </div>

      {/* ── Full scorecard toggle ─────────────────────────────────── */}
      <div className="px-4 mt-3">
        <button
          onClick={() => setShowScorecard(s => !s)}
          className="w-full flex items-center justify-between px-4 py-3.5 gt-card
                     active:opacity-75 transition-opacity"
          style={{ textAlign: 'left' }}>
          <span style={{ fontWeight: 600, color: '#1a3a2a', fontSize: 15 }}>
            {nine.label} — Full Scorecard
          </span>
          <ChevronRight size={18} style={{ color: '#9db4a0',
            transform: showScorecard ? 'rotate(90deg)' : 'none',
            transition: 'transform 0.2s' }} />
        </button>

        {showScorecard && (
          <div className="gt-card overflow-hidden mt-2">
            <FullScorecard nine={nine} activeTee={tee} onTeeChange={setTee} />
          </div>
        )}
      </div>

      <div className="h-4" />
    </div>
  )
}

// ─── Full Scorecard Table ─────────────────────────────────────────────────────
function FullScorecard({ nine, activeTee, onTeeChange }: {
  nine: typeof NINES[0]
  activeTee: TeeColor
  onTeeChange: (t: TeeColor) => void
}) {
  return (
    <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' as const }}>
      <table style={{ width: '100%', minWidth: 360, fontSize: 12, borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 700,
                         color: '#6b7280', fontSize: 10, textTransform: 'uppercase',
                         letterSpacing: '0.06em', position: 'sticky', left: 0, background: '#f1f5f9' }}>
              Tee
            </th>
            {nine.holes.map(h => (
              <th key={h.hole} style={{ padding: '8px 4px', textAlign: 'center',
                                        fontWeight: 600, color: '#6b7280', minWidth: 32 }}>
                {h.hole}
              </th>
            ))}
            <th style={{ padding: '8px 10px', textAlign: 'center',
                         fontWeight: 700, color: '#1a3a2a' }}>
              Out
            </th>
          </tr>
        </thead>
        <tbody>
          {TEE_COLORS.map((tc, ri) => {
            const active = tc.key === activeTee
            return (
              <tr key={tc.key}
                onClick={() => onTeeChange(tc.key)}
                style={{ background: active ? '#eef6f0' : ri % 2 === 0 ? '#fff' : '#fafafa',
                         cursor: 'pointer' }}>
                {/* Tee label */}
                <td style={{ padding: '9px 10px', fontWeight: 700, position: 'sticky',
                             left: 0, background: active ? '#eef6f0' : ri % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <div className="flex items-center gap-1.5">
                    <span style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                                   background: tc.dot,
                                   border: tc.key === 'white' ? '1.5px solid #cbd5e1' : 'none',
                                   display: 'inline-block' }} />
                    <span style={{ color: tc.key === 'white' ? '#475569' : tc.dot, fontSize: 11, fontWeight: 700 }}>
                      {tc.label}
                    </span>
                  </div>
                </td>
                {nine.holes.map(h => (
                  <td key={h.hole} style={{ padding: '9px 4px', textAlign: 'center',
                                            color: '#374151', fontWeight: active ? 700 : 400 }}>
                    {h.yardages[tc.key]}
                  </td>
                ))}
                <td style={{ padding: '9px 10px', textAlign: 'center',
                             fontWeight: 700, color: active ? '#1a3a2a' : '#6b7280' }}>
                  {nine.totals[tc.key]}
                </td>
              </tr>
            )
          })}

          {/* Par row */}
          <tr style={{ background: '#1a3a2a' }}>
            <td style={{ padding: '9px 10px', fontWeight: 700, color: '#c99a18',
                         position: 'sticky', left: 0, background: '#1a3a2a',
                         fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Par
            </td>
            {nine.holes.map(h => (
              <td key={h.hole} style={{ padding: '9px 4px', textAlign: 'center',
                                        fontWeight: 700, color: '#fff' }}>
                {h.par}
              </td>
            ))}
            <td style={{ padding: '9px 10px', textAlign: 'center',
                         fontWeight: 800, color: '#c99a18' }}>
              {nine.totals.par}
            </td>
          </tr>

          {/* Handicap row */}
          <tr style={{ background: '#f8f9fa' }}>
            <td style={{ padding: '9px 10px', color: '#9ca3af', fontWeight: 500,
                         position: 'sticky', left: 0, background: '#f8f9fa',
                         fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Hdcp
            </td>
            {nine.holes.map(h => (
              <td key={h.hole} style={{ padding: '9px 4px', textAlign: 'center', color: '#6b7280' }}>
                {h.handicap}
              </td>
            ))}
            <td style={{ padding: '9px 10px', textAlign: 'center', color: '#9ca3af' }}>—</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

// ─── Map View ─────────────────────────────────────────────────────────────────
function MapView() {
  const [zoom, setZoom]     = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [fullscreen, setFullscreen] = useState(false)

  // Touch pan state
  const lastTouch  = useRef<{ x: number; y: number } | null>(null)
  const pinchRef   = useRef<number | null>(null)

  const clampZoom = (z: number) => Math.min(4, Math.max(0.8, z))

  function resetView() {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
  }

  function handleTouchStart(e: TouchEvent) {
    if (e.touches.length === 1) {
      lastTouch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      pinchRef.current = Math.sqrt(dx * dx + dy * dy)
    }
  }

  function handleTouchMove(e: TouchEvent) {
    e.preventDefault()
    if (e.touches.length === 1 && lastTouch.current) {
      const dx = e.touches[0].clientX - lastTouch.current.x
      const dy = e.touches[0].clientY - lastTouch.current.y
      setOffset(o => ({ x: o.x + dx, y: o.y + dy }))
      lastTouch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    } else if (e.touches.length === 2 && pinchRef.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      const ratio = dist / pinchRef.current
      setZoom(z => clampZoom(z * ratio))
      pinchRef.current = dist
    }
  }

  function handleTouchEnd() {
    lastTouch.current = null
    pinchRef.current  = null
  }

  const mapContent = (
    <div
      className="relative overflow-hidden bg-turf-900"
      style={{ touchAction: 'none', userSelect: 'none',
               height: fullscreen ? '100dvh' : 420 }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={COURSE_MAP_IMAGE}
        alt="Great Trail Golf Course Layout"
        className="absolute max-w-none"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
          top: '50%', left: '50%',
          marginTop: '-50%', marginLeft: '-50%',
          width: '100%', height: '100%',
          objectFit: 'contain',
          transition: pinchRef.current ? 'none' : 'transform 0.05s linear',
        }}
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        draggable={false}
      />

      {/* Zoom controls overlay */}
      <div className="absolute top-3 right-3 flex flex-col gap-1.5">
        <button onClick={() => setZoom(z => clampZoom(z + 0.3))}
          className="w-10 h-10 rounded-xl flex items-center justify-center active:opacity-60"
          style={{ background: 'rgba(26,58,42,0.85)', backdropFilter: 'blur(6px)' }}>
          <ZoomIn size={18} color="#fff" />
        </button>
        <button onClick={() => setZoom(z => clampZoom(z - 0.3))}
          className="w-10 h-10 rounded-xl flex items-center justify-center active:opacity-60"
          style={{ background: 'rgba(26,58,42,0.85)', backdropFilter: 'blur(6px)' }}>
          <ZoomOut size={18} color="#fff" />
        </button>
        <button onClick={resetView}
          className="w-10 h-10 rounded-xl flex items-center justify-center active:opacity-60 mt-1"
          style={{ background: 'rgba(26,58,42,0.85)', backdropFilter: 'blur(6px)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>
        <button onClick={() => setFullscreen(f => !f)}
          className="w-10 h-10 rounded-xl flex items-center justify-center active:opacity-60"
          style={{ background: 'rgba(26,58,42,0.85)', backdropFilter: 'blur(6px)' }}>
          <Maximize2 size={16} color="#fff" />
        </button>
      </div>

      {/* Zoom level pill */}
      <div className="absolute bottom-3 left-3 px-2 py-1 rounded-lg"
        style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)' }}>
        <span style={{ color: '#fff', fontSize: 11, fontWeight: 600 }}>
          {Math.round(zoom * 100)}%
        </span>
      </div>
    </div>
  )

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-turf-900">
        <button
          onClick={() => setFullscreen(false)}
          className="absolute top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-2 rounded-xl active:opacity-60"
          style={{ background: 'rgba(26,58,42,0.85)', backdropFilter: 'blur(6px)',
                   paddingTop: 'max(env(safe-area-inset-top), 8px)' }}>
          <ChevronLeft size={18} color="#fff" />
          <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Back</span>
        </button>
        {mapContent}
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto"
      style={{ WebkitOverflowScrolling: 'touch' as const, paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}>
      <div className="page-content">

        {/* Instruction banner */}
        <div className="gt-card overflow-hidden">
          <div className="px-4 py-2.5 flex items-center justify-between border-b border-cream-100"
            style={{ background: '#1a3a2a' }}>
            <p style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Course Layout</p>
            <p style={{ color: '#9db4a0', fontSize: 11 }}>Pinch to zoom · Drag to pan</p>
          </div>
          {mapContent}
        </div>

        {/* Nine totals summary */}
        <div className="gt-card overflow-hidden">
          <div className="px-4 py-3 border-b border-cream-100">
            <p style={{ fontWeight: 600, color: '#1a3a2a', fontSize: 15 }}>Yardage Totals</p>
          </div>
          <div className="overflow-x-auto">
            <table style={{ width: '100%', minWidth: 340, fontSize: 12, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f1f5f9' }}>
                  <th style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 700,
                               color: '#6b7280', fontSize: 10, textTransform: 'uppercase',
                               letterSpacing: '0.06em' }}>Nine</th>
                  {TEE_COLORS.map(tc => (
                    <th key={tc.key} style={{ padding: '8px 8px', textAlign: 'center',
                                              fontWeight: 700 }}>
                      <span style={{ color: tc.key === 'white' ? '#475569' : tc.dot }}>
                        {tc.label}
                      </span>
                    </th>
                  ))}
                  <th style={{ padding: '8px 12px', textAlign: 'center',
                               fontWeight: 700, color: '#1a3a2a' }}>Par</th>
                </tr>
              </thead>
              <tbody>
                {NINES.map((n, i) => (
                  <tr key={n.id} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 700, color: '#1a3a2a' }}>
                      {n.shortLabel}
                    </td>
                    {TEE_COLORS.map(tc => (
                      <td key={tc.key} style={{ padding: '10px 8px', textAlign: 'center',
                                                color: '#374151' }}>
                        {n.totals[tc.key]}
                      </td>
                    ))}
                    <td style={{ padding: '10px 12px', textAlign: 'center',
                                 fontWeight: 700, color: '#1a3a2a' }}>
                      {n.totals.par}
                    </td>
                  </tr>
                ))}
                {/* Grand totals */}
                <tr style={{ background: '#1a3a2a' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 800, color: '#c99a18' }}>Total</td>
                  {TEE_COLORS.map(tc => (
                    <td key={tc.key} style={{ padding: '10px 8px', textAlign: 'center',
                                              fontWeight: 700, color: '#fff' }}>
                      {NINES.reduce((sum, n) => sum + n.totals[tc.key], 0)}
                    </td>
                  ))}
                  <td style={{ padding: '10px 12px', textAlign: 'center',
                               fontWeight: 800, color: '#c99a18' }}>
                    {NINES.reduce((sum, n) => sum + n.totals.par, 0)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <a href="https://greattrailgc.com/golf/course-details/" target="_blank" rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 rounded-2xl active:opacity-75 transition-opacity"
          style={{ background: 'white', border: '2px solid #1a3a2a', color: '#1a3a2a',
                   minHeight: 50, fontWeight: 600, fontSize: 15 }}>
          <ExternalLink size={16} /> Official Course Details
        </a>

        <div className="h-2" />
      </div>
    </div>
  )
}
