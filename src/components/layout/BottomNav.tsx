import { NavLink } from 'react-router-dom'
import { Home, Flag, BarChart2, Compass, User } from 'lucide-react'

const tabs = [
  { to: '/',        label: 'Home',    Icon: Home },
  { to: '/golf',    label: 'Golf',    Icon: Flag },
  { to: '/scores',  label: 'Scores',  Icon: BarChart2 },
  { to: '/explore', label: 'Explore', Icon: Compass },
  { to: '/profile', label: 'Profile', Icon: User },
]

export function BottomNav() {
  return (
    <nav className="bottom-nav no-select">
      <div className="bottom-nav-row">
        {tabs.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className="flex-1 flex flex-col items-center justify-center gap-[3px]
                       active:opacity-60 transition-opacity duration-75"
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon
                    size={23}
                    strokeWidth={isActive ? 2.25 : 1.75}
                    className={isActive ? 'text-turf-700' : 'text-turf-300'}
                  />
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2
                                     w-1 h-1 rounded-full bg-gold-500" />
                  )}
                </div>
                <span
                  className="text-[10px] font-semibold tracking-wide"
                  style={{ color: isActive ? '#1a3a2a' : '#9db4a0' }}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
