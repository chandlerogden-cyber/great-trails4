import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Flag, Bed, UtensilsCrossed, CloudSun, Phone, MapPin, Map, BarChart2, Plus } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { useAuth } from '../context/AuthContext'
import { COURSE, IMAGES } from '../lib/courseConfig'

const quickActions = [
  { label: 'Tee Time',  icon: Flag,            to: '/golf/book',       bg: '#1a3a2a', text: '#fff' },
  { label: 'Course Map',icon: Map,             to: '/golf/map',        bg: '#2e7d5a', text: '#fff' },
  { label: 'Weather',   icon: CloudSun,        to: '/explore/weather', bg: '#0369a1', text: '#fff' },
  { label: 'Dining',    icon: UtensilsCrossed, to: '/explore/dining',  bg: '#92400e', text: '#fff' },
  { label: 'Lodging',   icon: Bed,             to: '/explore/lodge',   bg: '#4d3a1a', text: '#fff' },
  { label: 'Call',      icon: Phone,           to: `tel:${COURSE.phone}` as string, bg: '#c99a18', text: '#1a3a2a', isHref: true },
]

const planItems = [
  { emoji: '⛳', title: 'Golf',      desc: '27 scenic holes', to: '/golf' },
  { emoji: '🍽️', title: 'Dine',      desc: 'Two restaurants', to: '/explore/dining' },
  { emoji: '🛏️', title: 'Stay',      desc: 'The Inn at Great Trail', to: '/explore/lodge' },
  { emoji: '💍', title: 'Events',    desc: 'The Grand Venue', to: '/explore/events' },
]

export default function Home() {
  const { user } = useAuth()
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? null

  return (
    <div className="flex flex-col min-h-full">

      {/* ── Logo splash — clean dark green, no photo behind logo ── */}
      <div className="bg-turf-800 flex flex-col items-center text-center px-6 pb-5 flex-shrink-0"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 1.5rem)' }}>
        <img
          src={IMAGES.logo}
          alt={COURSE.name}
          className="w-48 max-w-[78vw] object-contain"
          style={{ filter: 'brightness(0) invert(1)' }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <p className="text-gold-400 text-[11px] font-semibold tracking-[0.2em] uppercase mt-1.5">
          Minerva, Ohio
        </p>
        {firstName && (
          <p className="text-turf-400 text-sm mt-1">Welcome back, {firstName}</p>
        )}
      </div>

      {/* ── Course photo ─────────────────────────────────────── */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: 128, background: '#1a3a2a' }}>
        <img src={IMAGES.heroHome} alt="Great Trail Golf Course"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.75 }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(15,36,25,.7) 0%,rgba(15,36,25,.1) 65%)' }} />
        <div className="absolute inset-0 flex flex-col justify-center px-5">
          <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-[0.18em]">Northeast Ohio</p>
          <p className="text-white font-display font-bold text-[21px] leading-tight mt-0.5">
            Golf · Dine · Stay · Celebrate
          </p>
          <Link to="/golf/book"
            className="mt-2.5 self-start inline-flex items-center gap-1.5 bg-gold-500
                       text-turf-900 text-xs font-bold px-3.5 py-2 rounded-full
                       active:opacity-75 transition-opacity">
            Book Tee Time →
          </Link>
        </div>
      </div>

      <PageWrapper>
        {/* Quick actions */}
        <div className="grid grid-cols-3 gap-2.5">
          {quickActions.map(({ label, icon: Icon, to, bg, text, isHref }) =>
            isHref ? (
              <a key={label} href={to}
                className="rounded-2xl pt-3.5 pb-3 px-2 flex flex-col items-center gap-1.5
                           active:opacity-75 transition-opacity"
                style={{ background: bg, boxShadow: '0 2px 8px rgba(0,0,0,0.14)' }}>
                <Icon size={20} strokeWidth={1.75} style={{ color: text }} />
                <span className="text-[11px] font-semibold text-center leading-tight"
                  style={{ color: text }}>{label}</span>
              </a>
            ) : (
              <Link key={label} to={to}
                className="rounded-2xl pt-3.5 pb-3 px-2 flex flex-col items-center gap-1.5
                           active:opacity-75 transition-opacity"
                style={{ background: bg, boxShadow: '0 2px 8px rgba(0,0,0,0.14)' }}>
                <Icon size={20} strokeWidth={1.75} style={{ color: text }} />
                <span className="text-[11px] font-semibold text-center leading-tight"
                  style={{ color: text }}>{label}</span>
              </Link>
            )
          )}
        </div>

        {/* For Your Round */}
        <div>
          <p className="section-label mb-2.5">For Your Round</p>
          <div className="gt-card divide-y divide-cream-100">
            <Link to="/golf/book" className="list-row">
              <div className="icon-box bg-turf-50"><Flag size={17} className="text-turf-700" /></div>
              <div className="flex-1"><p className="font-semibold text-turf-800 text-sm">Book a Tee Time</p>
                <p className="text-turf-400 text-xs">Reserve online via Club Caddie</p></div>
              <span className="text-turf-300">›</span>
            </Link>
            <Link to="/golf/map" className="list-row">
              <div className="icon-box bg-turf-50"><Map size={17} className="text-turf-700" /></div>
              <div className="flex-1"><p className="font-semibold text-turf-800 text-sm">Course Map & Scorecard</p>
                <p className="text-turf-400 text-xs">27 holes · hole-by-hole yardages</p></div>
              <span className="text-turf-300">›</span>
            </Link>
            <Link to="/golf/my-tee-times" className="list-row">
              <div className="icon-box bg-turf-50"><Plus size={17} className="text-turf-700" /></div>
              <div className="flex-1"><p className="font-semibold text-turf-800 text-sm">My Tee Times</p>
                <p className="text-turf-400 text-xs">Track and manage your bookings</p></div>
              <span className="text-turf-300">›</span>
            </Link>
            <Link to="/scores" className="list-row">
              <div className="icon-box bg-turf-50"><BarChart2 size={17} className="text-turf-700" /></div>
              <div className="flex-1"><p className="font-semibold text-turf-800 text-sm">Score Logging</p>
                <p className="text-turf-400 text-xs">Track your game & stats</p></div>
              <span className="text-turf-300">›</span>
            </Link>
          </div>
        </div>

        {/* Plan Your Visit */}
        <div>
          <p className="section-label mb-2.5">Plan Your Visit</p>
          <div className="grid grid-cols-2 gap-2.5">
            {planItems.map(({ emoji, title, desc, to }) => (
              <Link key={to} to={to}
                className="gt-card p-4 flex flex-col gap-1 active:opacity-75 transition-opacity">
                <span className="text-2xl leading-none">{emoji}</span>
                <p className="font-display font-bold text-turf-800 text-base mt-1.5">{title}</p>
                <p className="text-turf-400 text-xs leading-snug">{desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured lodging */}
        <div className="gt-card overflow-hidden">
          <div className="relative overflow-hidden" style={{ height: 120, background: '#1a3a2a' }}>
            <img src={IMAGES.lodgingHero} alt="The Inn at Great Trail"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(15,36,25,.85) 0%,transparent 60%)' }} />
            <div className="absolute bottom-0 left-0 p-3.5">
              <p className="section-label text-gold-300">Stay & Play</p>
              <p className="text-white font-display font-bold text-lg leading-tight mt-0.5">The Inn at Great Trail</p>
            </div>
          </div>
          <div className="px-4 py-3 flex items-center justify-between">
            <p className="text-turf-400 text-sm">5 rooms · 2 premier suites</p>
            <Link to="/explore/lodge" className="text-turf-700 text-sm font-bold active:opacity-60 transition-opacity py-1">
              Book →
            </Link>
          </div>
        </div>

        {/* Contact strip */}
        <div className="gt-card divide-y divide-cream-100">
          <a href={`tel:${COURSE.phone}`} className="list-row">
            <div className="icon-box bg-turf-50"><Phone size={17} className="text-turf-700" /></div>
            <div className="flex-1 min-w-0">
              <p className="section-label">Pro Shop</p>
              <p className="text-turf-800 font-semibold text-sm">{COURSE.phoneDisplay}</p>
            </div>
            <span className="text-turf-300 text-lg flex-shrink-0">›</span>
          </a>
          <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer" className="list-row">
            <div className="icon-box bg-turf-50"><MapPin size={17} className="text-turf-700" /></div>
            <div className="flex-1 min-w-0">
              <p className="section-label">Address</p>
              <p className="text-turf-800 font-semibold text-sm truncate">{COURSE.address}</p>
            </div>
            <span className="text-turf-300 text-lg flex-shrink-0">›</span>
          </a>
        </div>

        <div className="h-2" />
      </PageWrapper>
    </div>
  )
}
