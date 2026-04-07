import { AQIPoint } from '../types'

interface Props {
  forecast: AQIPoint[]
  currentAQI: number
}

export default function ForecastChart({ forecast, currentAQI }: Props) {
  const maxAQI = Math.max(...forecast.map((item) => item.aqi), currentAQI, 200)
  return (
    <section className="glass-card p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AQI 7-day projection</p>
          <h3 className="mt-2 text-2xl font-bold">Tomorrow through next week</h3>
        </div>
        <div className="rounded-full bg-slate-950/60 px-4 py-2 text-sm text-slate-200">Live index: {currentAQI}</div>
      </div>
      <div className="mt-6 grid gap-4">
        {forecast.map((point) => {
          const width = Math.min(100, Math.max(10, (point.aqi / maxAQI) * 100))
          const color = point.aqi <= 50 ? '#34d399' : point.aqi <= 100 ? '#facc15' : point.aqi <= 150 ? '#fb923c' : point.aqi <= 200 ? '#f97316' : '#be185d'
          return (
            <div key={point.date} className="space-y-2">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>{point.date}</span>
                <span className="font-semibold">{Math.round(point.aqi)}</span>
              </div>
              <div className="h-3 rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: `${width}%`, backgroundColor: color }} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
