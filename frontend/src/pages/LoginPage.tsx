import { useState } from 'react'

interface Props {
  onLogin: (email: string, password: string) => void
  onSignup: (payload: Record<string, any>) => void
  error?: string
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
]

export default function LoginPage({ onLogin, onSignup, error }: Props) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [age, setAge] = useState('')
  const [breathingIssues, setBreathingIssues] = useState(false)
  const [exposure, setExposure] = useState('moderate')
  const [language, setLanguage] = useState('en')
  const [symptoms, setSymptoms] = useState('')

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="glass-card max-w-4xl w-full p-8 grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-extrabold neon-text">ATMOSYNC</h1>
            <p className="mt-3 text-slate-300">Futuristic AQI forecasting with health intelligence, live alerts, and eco rewards.</p>
          </div>
          <div className="rounded-3xl bg-slate-950/40 p-6 border border-white/10 shadow-inner">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Language</p>
            <div className="mt-4 flex gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`rounded-2xl px-4 py-2 transition ${language === lang.code ? 'bg-sky-500 text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
                  onClick={() => setLanguage(lang.code)}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3 text-slate-300">
            <p className="text-lg font-semibold">{mode === 'login' ? 'Secure access to your ATMOSYNC dashboard' : 'Create your eco-health profile'}</p>
            <p className="text-sm">{mode === 'login' ? 'Login to view your forecast, map, and alerts.' : 'Sign up to unlock personalized risk analysis and gamified rewards.'}</p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex gap-2 rounded-full bg-slate-900/70 p-1">
            <button
              className={`w-full rounded-full py-3 text-sm font-semibold ${mode === 'login' ? 'bg-sky-500 text-white' : 'text-slate-300'}`}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              className={`w-full rounded-full py-3 text-sm font-semibold ${mode === 'signup' ? 'bg-sky-500 text-white' : 'text-slate-300'}`}
              onClick={() => setMode('signup')}
            >
              Signup
            </button>
          </div>
          {error && <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-red-100">{error}</div>}
          <div className="grid gap-4">
            <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {mode === 'signup' && (
              <>
                <input className="input" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                <div className="grid gap-4 md:grid-cols-2">
                  <input className="input" placeholder="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
                  <select className="input" value={exposure} onChange={(e) => setExposure(e.target.value)}>
                    <option value="low">Low exposure</option>
                    <option value="moderate">Moderate exposure</option>
                    <option value="high">High exposure</option>
                  </select>
                </div>
                <label className="flex items-center gap-3 text-sm text-slate-300">
                  <input type="checkbox" className="accent-sky-400" checked={breathingIssues} onChange={(e) => setBreathingIssues(e.target.checked)} />
                  I have breathing issues
                </label>
                <input className="input" placeholder="Symptoms (cough, irritation)" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} />
              </>
            )}
          </div>
          <button
            className="w-full rounded-3xl bg-sky-500 px-6 py-4 text-lg font-semibold text-black shadow-neon hover:bg-sky-400"
            onClick={() => {
              if (mode === 'login') onLogin(email, password)
              else onSignup({ email, password, full_name: fullName, age: Number(age), breathing_issues: breathingIssues, outdoor_exposure: exposure, symptoms })
            }}
          >
            {mode === 'login' ? 'Enter ATMOSYNC' : 'Create profile'}
          </button>
          <p className="text-sm text-slate-400">This futuristic application supports English and Hindi experiences, and is designed for global cities.</p>
        </div>
      </div>
    </div>
  )
}
