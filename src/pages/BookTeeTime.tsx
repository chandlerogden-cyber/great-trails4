import { useState } from 'react'
import { ExternalLink, Phone, Flag, Clock, PlusCircle } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function BookTeeTime() {
  const { user } = useAuth()
  const [booked, setBooked] = useState(false)

  return (
    <>
      <TopBar title="Book Tee Time" showBack />
      <main className="page-scroll">
        <div className="relative overflow-hidden flex-shrink-0" style={{ height: 160, background: '#1a3a2a' }}>
          <img src={IMAGES.course1} alt="Great Trail Golf Course"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(15,36,25,.85) 0%,transparent 55%)' }} />
          <div className="absolute bottom-0 left-0 p-5">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-[0.18em]">27 Scenic Holes</p>
            <p className="font-display text-white text-[22px] font-bold">Book a Tee Time</p>
          </div>
        </div>

        <div className="page-content">
          <a href={BOOKING.teeTime} target="_blank" rel="noopener noreferrer"
            onClick={() => setBooked(true)}
            className="btn-primary w-full text-base">
            <Flag size={20} /> Book Tee Time Online
          </a>

          {/* After tapping book — prompt to save */}
          {booked && user && (
            <div className="gt-card p-4 border-2 border-turf-200">
              <p className="font-semibold text-turf-800 mb-1">Just booked?</p>
              <p className="text-turf-500 text-sm mb-3">Save your tee time to My Tee Times to track your rounds.</p>
              <Link to="/golf/my-tee-times" className="btn-outline w-full py-3 text-sm">
                <PlusCircle size={16} /> Save to My Tee Times
              </Link>
            </div>
          )}
          {booked && !user && (
            <div className="gt-card p-4 border-2 border-gold-300">
              <p className="font-semibold text-turf-800 mb-1">Track your round</p>
              <p className="text-turf-500 text-sm mb-3">Log in to save tee times and score your round.</p>
              <Link to="/auth" className="btn-primary w-full py-3 text-sm">Log In or Sign Up</Link>
            </div>
          )}

          <div className="gt-card p-4 space-y-3">
            <p className="font-semibold text-turf-800">Booking Info</p>
            <div className="flex items-start gap-3 text-sm text-turf-500">
              <Clock size={15} className="text-turf-300 flex-shrink-0 mt-0.5" />
              <span>{COURSE.hours}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-turf-500">
              <Flag size={15} className="text-turf-300 flex-shrink-0 mt-0.5" />
              <span>27 scenic holes across 330 acres · Bent grass greens</span>
            </div>
            <p className="text-turf-300 text-xs pt-1 border-t border-cream-100">
              Opens in your browser via Club Caddie, Great Trail's official booking system.
            </p>
          </div>

          <div className="gt-card p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-turf-800">Rates &amp; Passes</p>
              <p className="text-turf-400 text-sm">Green fees, season passes, twilight</p>
            </div>
            <a href="https://greattrailgc.com/golf/rates-passes/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-turf-600 text-sm font-semibold flex-shrink-0 ml-3">
              View <ExternalLink size={13} />
            </a>
          </div>

          <div className="pt-1">
            <p className="text-center text-turf-400 text-sm mb-3">Prefer to call?</p>
            <a href={`tel:${COURSE.phone}`} className="btn-outline w-full">
              <Phone size={18} /> {COURSE.phoneDisplay}
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
