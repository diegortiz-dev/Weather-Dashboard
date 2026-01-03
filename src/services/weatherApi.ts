import axios from "axios"
import type { WeatherData, ForecastData } from "../types/weather"

const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
})

export const getWeatherByCoords = (lat: number, lon: number) =>
  api.get<WeatherData>("/weather", {
    params: {
      lat,
      lon,
      units: "metric",
      lang: "pt_br",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  })

export const getWeatherByCity = (city: string) =>
  api.get<WeatherData>("/weather", {
    params: {
      q: city,
      units: "metric",
      lang: "pt_br",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  })

export const getForecastByCoords = (lat: number, lon: number) =>
  api.get<ForecastData>("/forecast", {
    params: {
      lat,
      lon,
      units: "metric",
      lang: "pt_br",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  })

export const getForecastByCity = (city: string) =>
  api.get<ForecastData>("/forecast", {
    params: {
      q: city,
      units: "metric",
      lang: "pt_br",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  })
