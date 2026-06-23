import { useEffect, useState } from 'react'
import { Droplets, Wind, Thermometer, Sun, Cloud, CloudRain } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const LAT = import.meta.env.VITE_LAT || '40.7284'
const LON = import.meta.env.VITE_LON || '-81.1007'

interface CurrentWeather {
  main: { temp: number; feels_like: number; humidity: number }
  wind: { speed: number; deg: number }
  weather: { description: string; icon: string; main: string }[]
  visibility: number
}
interface ForecastItem {
  dt: number
  main: { temp_min: number; temp_max: number }
  weather: { description: string; icon: string; main: string }[]
  pop: number
}

function toDailyForecasts(list: ForecastItem[]) {
  const days: Record<string, ForecastItem & { temps: number[] }> = {}
  list.forEach(item => {
    const day = new Date(item.dt * 1000).toLocaleDateString('en-US')
    if (!days[day]) days[day] = { ...item, temps: [item.main.temp_min, item.main.temp_max] }
    else {
      days[day].temps.push(item.main.temp_min, item.main.temp_max)
      if (item.pop > days[day].pop) days[day].pop = item.pop
    }
  })
  return Object.values(days).slice(1, 4).map(d => ({
    ...d, main: { temp_min: Math.min(...d.temps), temp_max: Math.max(...d.temps) }
  }))
}

function windDirection(deg: number) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

function golfCondition(temp: number, wind: number, pop: number) {
  if (pop > 0.5) return { emoji: '🌧️', text: 'Rain likely — check before heading out', color: '#1d4ed8' }
  if (pop > 0.25) return { emoji: '🌦️', text: 'Chance of rain — pack rain gear', color: '#0369a1' }
  if (wind > 20) return { emoji: '💨', text: 'High winds — club up and aim carefully', color: '#6b7280' }
  if (temp < 45) return { emoji: '🥶', text: 'Bundle up — cold out on the course', color: '#374151' }
  if (temp < 55) return { emoji: '🧥', text: 'A little chilly — bring a layer', color: '#6b7280' }
  if (temp >= 55 && wind < 15 && pop < 0.2) return { emoji: '⛳', text: 'Great day to play!', color: '#15803d' }
  return { emoji: '🏌️', text: 'Decent conditions — enjoy your round', color: '#1a3a2a' }
}

function iconUrl(code: string) {
  return `https://openweathermap.org/img/wn/${code}@2x.png`
}

export default function Weather() {
  const [current, setCurrent] = useState<CurrentWeather | null>(null)
  const [forecast, setForecast] = useState<ForecastItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!API_KEY) {
      setError('Add VITE_OPENWEATHER_API_KEY to Netlify environment variables.')
      setLoading(false)
      return
    }
    const base = 'https://api.openweathermap.org/data/2.5'
    Promise.all([
      fetch(`${base}/weather?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`).then(r => r.json()),
      fetch(`${base}/forecast?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`).then(r => r.json()),
    ]).then(([cur, fore]) => {
      setCurrent(cur)
      setForecast(toDailyForecasts(fore.list))
      setLoading(false)
    }).catch(() => { setError('Could not load weather data.'); setLoading(false) })
  }, [])

  return (
    <>
      <TopBar title="Weather" showBack />
      <main className="page-scroll">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-10 h-10 border-2 border-turf-200 border-t-turf-600 rounded-full animate-spin" />
            <p className="text-turf-400 text-sm">Loading weather…</p>
          </div>
        )}

        {error && (
          <div className="page-content">
            <div className="gt-card p-5 text-center">
              <p className="text-2xl mb-2">🌡️</p>
              <p className="text-turf-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {current && (
          <div className="page-content">

            {/* Golf condition banner */}
            {(() => {
              const { emoji, text, color } = golfCondition(
                current.main.temp,
                current.wind.speed,
                forecast[0]?.pop ?? 0
              )
              return (
                <div className="gt-card p-4 flex items-center gap-3"
                  style={{ borderLeft: `4px solid ${color}` }}>
                  <span className="text-2xl">{emoji}</span>
                  <div>
                    <p className="font-semibold text-turf-800 text-sm">Course Conditions</p>
                    <p className="text-sm" style={{ color }}>{text}</p>
                  </div>
                </div>
              )
            })()}

            {/* Current conditions */}
            <div className="gt-card overflow-hidden">
              <div className="p-5" style={{ background: '#1a3a2a' }}>
                <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest mb-3">
                  Minerva, Ohio — Now
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-white" style={{ fontSize: 72, lineHeight: 1 }}>
                      {Math.round(current.main.temp)}°
                    </p>
                    <p className="text-turf-300 text-sm capitalize mt-1">
                      {current.weather[0].description}
                    </p>
                    <p className="text-turf-400 text-xs mt-0.5">
                      Feels like {Math.round(current.main.feels_like)}°
                    </p>
                  </div>
                  <img src={iconUrl(current.weather[0].icon)} alt=""
                    className="w-20 h-20 -mr-2" />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 divide-x divide-cream-100 border-t border-cream-100">
                {[
                  { Icon: Droplets, label: 'Humidity', value: `${current.main.humidity}%` },
                  { Icon: Wind,     label: `Wind ${windDirection(current.wind.deg)}`, value: `${Math.round(current.wind.speed)} mph` },
                  { Icon: Thermometer, label: 'Feels Like', value: `${Math.round(current.main.feels_like)}°` },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="py-3 text-center">
                    <Icon size={15} className="text-turf-400 mx-auto mb-1" />
                    <p className="font-semibold text-turf-800 text-sm">{value}</p>
                    <p className="text-turf-400 text-[10px] mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-day forecast */}
            {forecast.length > 0 && (
              <div className="gt-card overflow-hidden">
                <div className="px-4 py-3 border-b border-cream-100">
                  <p className="font-semibold text-turf-800">3-Day Forecast</p>
                </div>
                {forecast.map((day, i) => {
                  const d = new Date(day.dt * 1000)
                  const dayName = i === 0
                    ? 'Tomorrow'
                    : d.toLocaleDateString('en-US', { weekday: 'long' })
                  const rainPct = Math.round(day.pop * 100)
                  return (
                    <div key={day.dt}
                      className="flex items-center gap-3 px-4 py-3 border-b border-cream-50 last:border-0">
                      <p className="text-turf-700 font-medium text-sm w-24 flex-shrink-0">{dayName}</p>
                      <img src={iconUrl(day.weather[0].icon)} alt="" className="w-8 h-8 flex-shrink-0" />
                      <p className="text-turf-400 text-sm capitalize flex-1 truncate">
                        {day.weather[0].description}
                      </p>
                      {rainPct > 10 && (
                        <span className="text-sky-500 text-xs font-semibold flex-shrink-0">{rainPct}%</span>
                      )}
                      <p className="text-turf-700 text-sm font-semibold flex-shrink-0">
                        {Math.round(day.main.temp_max)}° / {Math.round(day.main.temp_min)}°
                      </p>
                    </div>
                  )
                })}
              </div>
            )}

            <p className="text-center text-turf-300 text-xs pb-2">
              Weather data for Minerva, Ohio · Updated in real time
            </p>
          </div>
        )}
      </main>
    </>
  )
}
