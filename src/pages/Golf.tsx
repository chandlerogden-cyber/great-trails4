import { Routes, Route, Link } from 'react-router-dom'
import { Flag, Calendar, PlusCircle, BookOpen, Users, Trophy, Map } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { IMAGES } from '../lib/courseConfig'
import BookTeeTime from './BookTeeTime'
import MyTeeTimes from './MyTeeTimes'
import CourseMap from './CourseMap'
import { useAuth } from '../context/AuthContext'

function GolfHome() {
  const { user } = useAuth()
  return (
    <>
      <TopBar title="Golf" />
      <main className="page-scroll">
        <div className="relative overflow-hidden flex-shrink-0" style={{ height: 160, background: '#1a3a2a' }}>
          <img src={IMAGES.course1} alt="Great Trail Golf"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(15,36,25,.85) 0%,transparent 55%)' }} />
          <div className="absolute bottom-0 left-0 p-5">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-[0.18em]">Minerva, Ohio</p>
            <p className="font-display text-white text-[22px] font-bold leading-tight">
              27 Scenic Holes
            </p>
          </div>
        </div>

        <div className="page-content">
          <Link to="/golf/book"
            className="gt-card bg-turf-700 text-white flex items-center gap-4 p-4 active:opacity-80 transition-opacity">
            <div className="icon-box-lg bg-white/15"><Calendar size={20} className="text-gold-300" /></div>
            <div className="flex-1">
              <p className="font-semibold">Book a Tee Time</p>
              <p className="text-turf-200 text-sm">Reserve online · Club Caddie</p>
            </div>
            <span className="opacity-40 text-xl">›</span>
          </Link>

          <Link to="/golf/map"
            className="gt-card flex items-center gap-4 p-4 active:opacity-75 transition-opacity">
            <div className="icon-box-lg bg-turf-50"><Map size={20} className="text-turf-600" /></div>
            <div className="flex-1">
              <p className="font-semibold text-turf-800">Course Map & Scorecard</p>
              <p className="text-turf-400 text-sm">Hole-by-hole yardages & layout</p>
            </div>
            <span className="text-turf-300 text-xl">›</span>
          </Link>

          {user && (
            <Link to="/golf/my-tee-times"
              className="gt-card flex items-center gap-4 p-4 active:opacity-75 transition-opacity">
              <div className="icon-box-lg bg-turf-50"><PlusCircle size={20} className="text-turf-600" /></div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">My Tee Times</p>
                <p className="text-turf-400 text-sm">View and log your bookings</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </Link>
          )}

          {[
            { href: 'https://greattrailgc.com/golf/rates-passes/', Icon: BookOpen, label: 'Rates & Passes', sub: 'Green fees, twilight, season passes' },
            { href: 'https://greattrailgc.com/golf/leagues/', Icon: Users, label: 'Leagues', sub: 'Join a golf league' },
            { href: 'https://greattrailgc.com/golf/outings/', Icon: Trophy, label: 'Golf Outings', sub: 'Corporate & group events' },
          ].map(({ href, Icon, label, sub }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="gt-card flex items-center gap-4 p-4 active:opacity-75 transition-opacity">
              <div className="icon-box-lg bg-cream-100"><Icon size={20} className="text-turf-600" /></div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">{label}</p>
                <p className="text-turf-400 text-sm">{sub}</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </a>
          ))}

          <div className="gt-card p-4">
            <p className="font-semibold text-turf-800 mb-3">Course Overview</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Total Holes', value: '27' },
                { label: 'Three 9s', value: 'F/M/B' },
                { label: 'Greens', value: 'Bent Grass' },
                { label: 'Location', value: 'Minerva, OH' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-cream-100 rounded-xl p-3 text-center">
                  <p className="section-label mb-0.5">{label}</p>
                  <p className="font-display text-turf-800 font-bold text-lg">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default function Golf() {
  return (
    <Routes>
      <Route index element={<GolfHome />} />
      <Route path="book" element={<BookTeeTime />} />
      <Route path="my-tee-times" element={<MyTeeTimes />} />
      <Route path="map" element={<CourseMap />} />
    </Routes>
  )
}
