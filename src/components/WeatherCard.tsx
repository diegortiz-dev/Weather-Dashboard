import type { WeatherData } from "../types/weather"

interface WeatherCardProps {
  data: WeatherData
}

function formatTime(timestamp: number, timezone: number): string {
  const date = new Date((timestamp + timezone) * 1000)
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  })
}

function getWindDirection(deg: number): string {
  const directions = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"]
  const index = Math.round(deg / 45) % 8
  return directions[index]
}

export function WeatherCard({ data }: WeatherCardProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-xl p-6 text-white max-w-md mx-auto animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">{data.name}</h2>
          <p className="text-blue-200 text-sm">{data.sys.country}</p>
          <p className="text-blue-100 capitalize mt-1">
            {data.weather[0].description}
          </p>
        </div>
        <img 
          src={iconUrl} 
          alt={data.weather[0].description} 
          className="w-24 h-24 drop-shadow-lg" 
        />
      </div>

      <div className="mt-4">
        <div className="text-6xl font-light">
          {Math.round(data.main.temp)}°C
        </div>
        <div className="flex gap-4 mt-2 text-blue-200 text-sm">
          <span>Mín: {Math.round(data.main.temp_min)}°</span>
          <span>Máx: {Math.round(data.main.temp_max)}°</span>
        </div>
        <p className="text-blue-200 mt-1">
          Sensação: {Math.round(data.main.feels_like)}°C
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            <p className="text-blue-100 text-sm">Umidade</p>
          </div>
          <p className="text-xl font-semibold mt-1">{data.main.humidity}%</p>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <p className="text-blue-100 text-sm">Vento</p>
          </div>
          <p className="text-xl font-semibold mt-1">
            {data.wind.speed.toFixed(1)} m/s
            <span className="text-sm text-blue-200 ml-1">{getWindDirection(data.wind.deg)}</span>
          </p>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-blue-100 text-sm">Pressão</p>
          </div>
          <p className="text-xl font-semibold mt-1">{data.main.pressure} hPa</p>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <p className="text-blue-100 text-sm">Visibilidade</p>
          </div>
          <p className="text-xl font-semibold mt-1">{(data.visibility / 1000).toFixed(1)} km</p>
        </div>
      </div>

      <div className="mt-4 flex justify-between text-sm text-blue-200 border-t border-white/20 pt-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">🌅</span>
          <div>
            <p className="text-xs">Nascer do sol</p>
            <p className="text-white font-medium">{formatTime(data.sys.sunrise, data.timezone)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🌇</span>
          <div>
            <p className="text-xs">Pôr do sol</p>
            <p className="text-white font-medium">{formatTime(data.sys.sunset, data.timezone)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
