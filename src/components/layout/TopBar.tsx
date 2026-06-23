import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

interface TopBarProps {
  title?: string
  showBack?: boolean
  right?: ReactNode
}

export function TopBar({ title, showBack = false, right }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <header className="app-header no-select">
      <div className="app-header-row">

        {/* Left slot — back button or spacer */}
        <div style={{ width: 72, flexShrink: 0 }}>
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              aria-label="Go back"
              style={{ minWidth: 44, minHeight: 44 }}
              className="flex items-center gap-0.5 text-turf-600
                         active:opacity-50 transition-opacity duration-75 -ml-1"
            >
              <ChevronLeft size={22} strokeWidth={2.5} />
              <span className="text-sm font-semibold">Back</span>
            </button>
          )}
        </div>

        {/* Center — title always perfectly centered */}
        {title && (
          <h1 className="flex-1 text-center font-display font-bold text-turf-800
                         text-[17px] leading-tight truncate px-1">
            {title}
          </h1>
        )}

        {/* Right slot — fixed width to balance left slot */}
        <div style={{ width: 72, flexShrink: 0 }}
          className="flex justify-end items-center">
          {right}
        </div>

      </div>
    </header>
  )
}
