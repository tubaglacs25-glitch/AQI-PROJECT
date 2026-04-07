import { useEffect, useState } from 'react'
import axios from 'axios'
import { AQIForecast, UserProfile } from '../types'
import ThreeScene from '../components/ThreeScene'
import MapView from '../components/MapView'
import ForecastChart from '../components/ForecastChart'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

interface Props {
  user: UserProfile
  token: string
  onLogout: () => void
}

export default function Dashboard({ user, token, onLogout }: Props) {
  const [forecast, setForecast] = useState<AQIForecast | null>(null)
  const [news, setNews] = useState<Array<{ title: string; url: string; source: string }>>([])
  const [alerts, setAlerts] = useState<Array<{ message: string; severity: string }>>([])
  const [healthAdvice, setHealthAdvice] = useState('Welcome to your smart health companion.')
  const [voiceResponse, setVoiceResponse] = useState('Ask: Should I go outside today?')
  const [location, setLocation] = useState('Delhi')

  const authHeaders = { headers: { Authorization: `Bearer ${token}` } }

  useEffect(() => {
    const load = async () => {
      try {
        const forecastRes = await axios.get(`${API_URL}/aqi/forecast?city=${location}`, authHeaders)
        setForecast(forecastRes.data)
        const alertRes = await axios.get(`${API_URL}/news/alerts?aqi=${forecastRes.data.current_aqi}`)
        setAlerts(alertRes.data)
        const newsRes = await axios.get(`${API_URL}/news/latest?q=pollution`, authHeaders)
        setNews(newsRes.data)
      } catch (error) {
        console.error(error)
      }
    }
    load()
  }, [token, location])

  useEffect(() => {
    if (!forecast) return
    if (forecast.current_aqi > 200) {
      setHealthAdvice('AQI is hazardous. Wear a mask, stay indoors and hydrate well.')
    } else if (forecast.current_aqi > 150) {
      setHealthAdvice('AQI is unhealthy for sensitive groups. Limit outdoor exposure today.')
    } else {
      setHealthAdvice('Air quality is moderate. Enjoy smart outdoor activity with caution.')
    }
  }, [forecast])

  const handleVoiceQuestion = () => {
    const message = user.breathing_issues
      ? 'You have a respiratory condition and AQI is high; avoid outdoor activities.'
      : forecast && forecast.current_aqi > 150
      ? 'AQI is above safe levels, use a mask and reduce outdoor time.'
      : 'Conditions are acceptable; short outdoor activity is okay with care.'
    setVoiceResponse(message)
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message)
      utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 md:px-10">
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-sky-300">ATMOSYNC</p>
            <h1 className="text-4xl font-black neon-text">Air Intelligence Command</h1>
            <p className="mt-3 text-slate-300 max-w-2xl">A futuristic console blending AQI forecasting, health risk analytics, pollution maps, and eco game mechanics.</p>
          </div>
          <div className="rounded-3xl bg-white/5 border border-white/10 p-5 shadow-neon">
            <p className="text-sm text-slate-400">Logged in as</p>
            <p className="mt-2 text-lg font-semibold">{user.full_name || user.email}</p>
            <p className="text-xs text-slate-500">Level: {user.level}</p>
            <button className="mt-4 rounded-2xl bg-sky-500 px-4 py-2 text-black hover:bg-sky-400" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <section className="glass-card p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Live Forecast</p>
                  <h2 className="mt-2 text-3xl font-bold text-white">{forecast?.city || 'Loading city...'}</h2>
                  <p className="mt-2 text-slate-300">Current AQI: <span className="font-semibold">{forecast?.current_aqi ?? '---'}</span></p>
                </div>
                <div className="space-y-2">
                  <button className="w-full rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-black hover:bg-sky-400" onClick={handleVoiceQuestion}>Voice Assistant</button>
                  <button className="w-full rounded-2xl bg-white/10 px-5 py-3 text-sm hover:bg-white/20" onClick={() => setLocation(location === 'Delhi' ? 'Mumbai' : 'Delhi')}>Swap City</button>
                </div>
              </div>
              <p className="mt-4 rounded-3xl bg-slate-950/60 p-4 text-slate-200">{voiceResponse}</p>
            </section>
            <ForecastChart forecast={forecast?.forecast ?? []} currentAQI={forecast?.current_aqi ?? 0} />
            <section className="glass-card p-6">
              <h3 className="text-xl font-semibold neon-text">Health Risk Engine</h3>
              <p className="mt-3 text-slate-300">{healthAdvice}</p>
              <ul className="mt-4 grid gap-3 text-sm text-slate-200">
                <li className="rounded-2xl bg-slate-950/60 p-4">Outdoor exposure: {user.outdoor_exposure || 'moderate'}</li>
                <li className="rounded-2xl bg-slate-950/60 p-4">Breathing issues: {user.breathing_issues ? 'Yes' : 'No'}</li>
                <li className="rounded-2xl bg-slate-950/60 p-4">Symptom check: {user.symptoms || 'None reported'}</li>
              </ul>
            </section>
          </div>
          <aside className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold neon-text">City Heatmap</h3>
              <div className="mt-5 h-[320px] rounded-3xl overflow-hidden">
                <MapView aqi={forecast?.current_aqi ?? 120} />
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold neon-text">News & Alerts</h3>
              <div className="mt-4 flex flex-col gap-4">
                {alerts.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-950/60 p-4">
                    <p className="text-sm text-slate-300">{item.message}</p>
                    <span className="mt-2 inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.severity}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold neon-text">News Feed</h3>
              <div className="mt-4 space-y-4">
                {news.map((item, index) => (
                  <a key={index} href={item.url} target="_blank" rel="noreferrer" className="block rounded-3xl bg-slate-950/60 p-4 hover:bg-slate-900">
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-slate-400">{item.source}</p>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
        <section className="glass-card p-6">
          <h2 className="text-2xl font-bold neon-text">Future Pollution Simulation</h2>
          <p className="mt-2 text-slate-300">Explore how pollution could evolve if current trends continue over the next decade.</p>
          <div className="mt-6 h-[420px] rounded-3xl overflow-hidden bg-slate-950/70">
            <ThreeScene aqi={forecast?.current_aqi ?? 100} />
          </div>
        </section>
      </div>
    </div>
  )
}
