export interface UserProfile {
  id: number
  email: string
  full_name?: string
  age?: number
  breathing_issues?: boolean
  outdoor_exposure?: string
  symptoms?: string
  points?: number
  level?: string
}

export interface AQIPoint {
  date: string
  aqi: number
  category: string
  recommendation: string
}

export interface AQIForecast {
  city: string
  current_aqi: number
  forecast: AQIPoint[]
  heatmap: Record<string, any>
  risk_level: string
}
