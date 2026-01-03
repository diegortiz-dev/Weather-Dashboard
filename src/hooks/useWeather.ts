import { useState, useEffect, useCallback } from "react"
import {
  getWeatherByCoords,
  getWeatherByCity,
  getForecastByCoords,
  getForecastByCity,
} from "../services/weatherApi"
import { useGeolocation } from "./useGeolocation"
import type { WeatherData, ForecastItem } from "../types/weather"

const STORAGE_KEY = "weather_last_city"

interface UseWeatherReturn {
  weather: WeatherData | null
  forecast: ForecastItem[]
  isLoading: boolean
  error: string | null
  searchByCity: (city: string) => Promise<void>
  searchByLocation: () => Promise<void>
  lastCity: string | null
}

function processForecast(list: any[]): ForecastItem[] {
  // Agrupa previsões por dia e pega a do meio-dia ou a primeira disponível
  const dailyMap = new Map<string, any>()
  
  list.forEach((item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString("pt-BR")
    const hour = new Date(item.dt * 1000).getHours()
    
    if (!dailyMap.has(date) || hour === 12 || hour === 13) {
      dailyMap.set(date, item)
    }
  })

  return Array.from(dailyMap.values())
    .slice(0, 5)
    .map((item) => ({
      date: new Date(item.dt * 1000).toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      temp: Math.round(item.main.temp),
      temp_min: Math.round(item.main.temp_min),
      temp_max: Math.round(item.main.temp_max),
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      humidity: item.main.humidity,
      wind_speed: item.wind.speed,
    }))
}

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastCity, setLastCity] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEY)
  })
  const { getLocation } = useGeolocation()

  const searchByCity = useCallback(async (city: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        getWeatherByCity(city),
        getForecastByCity(city),
      ])

      setWeather(weatherRes.data)
      setForecast(processForecast(forecastRes.data.list))
      
      // Salvar última cidade pesquisada
      localStorage.setItem(STORAGE_KEY, city)
      setLastCity(city)
    } catch (err: any) {
      console.error(err)
      if (err.response?.status === 401) {
        setError("API Key inválida. Configure sua chave em .env")
      } else if (err.response?.status === 404) {
        setError("Cidade não encontrada. Verifique o nome e tente novamente.")
      } else {
        setError("Erro ao buscar dados do clima. Tente novamente.")
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const searchByCoords = useCallback(async (lat: number, lon: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        getWeatherByCoords(lat, lon),
        getForecastByCoords(lat, lon),
      ])

      setWeather(weatherRes.data)
      setForecast(processForecast(forecastRes.data.list))
      
      // Salvar nome da cidade obtida por geolocalização
      localStorage.setItem(STORAGE_KEY, weatherRes.data.name)
      setLastCity(weatherRes.data.name)
    } catch (err: any) {
      console.error(err)
      if (err.response?.status === 401) {
        setError("API Key inválida. Configure sua chave em .env")
      } else {
        setError("Erro ao buscar dados do clima. Verifique sua API key.")
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const searchByLocation = useCallback(async () => {
    setIsLoading(true)
    try {
      const coords = await getLocation()
      await searchByCoords(coords.latitude, coords.longitude)
    } catch (err) {
      console.error(err)
      setError("Não foi possível obter sua localização. Permita o acesso.")
      setIsLoading(false)
    }
  }, [getLocation, searchByCoords])

  // Carregar última cidade ou tentar geolocalização
  useEffect(() => {
    const savedCity = localStorage.getItem(STORAGE_KEY)
    if (savedCity) {
      searchByCity(savedCity)
    } else {
      searchByLocation()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    weather,
    forecast,
    isLoading,
    error,
    searchByCity,
    searchByLocation,
    lastCity,
  }
}
