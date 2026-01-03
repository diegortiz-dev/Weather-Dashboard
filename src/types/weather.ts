export interface WeatherData {
  name: string
  coord: {
    lat: number
    lon: number
  }
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
    temp_min: number
    temp_max: number
  }
  wind: {
    speed: number
    deg: number
  }
  weather: {
    id: number
    main: string
    description: string
    icon: string
  }[]
  visibility: number
  clouds: {
    all: number
  }
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  dt: number
  timezone: number
}

export interface ForecastItem {
  date: string
  temp: number
  temp_min: number
  temp_max: number
  description: string
  icon: string
  humidity: number
  wind_speed: number
}

export interface ForecastData {
  list: {
    dt: number
    dt_txt: string
    main: {
      temp: number
      feels_like: number
      humidity: number
      pressure: number
      temp_min: number
      temp_max: number
    }
    weather: {
      id: number
      main: string
      description: string
      icon: string
    }[]
    wind: {
      speed: number
      deg: number
    }
    visibility: number
    pop: number
  }[]
  city: {
    name: string
    country: string
    sunrise: number
    sunset: number
  }
}
