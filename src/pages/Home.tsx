import { WeatherCard } from "../components/WeatherCard"
import { ForecastChart } from "../components/ForecastChart"
import { ForecastCards } from "../components/ForecastCards"
import { SearchBar } from "../components/SearchBar"
import { ThemeToggle } from "../components/ThemeToggle"
import { WeatherCardSkeleton, ForecastCardsSkeleton } from "../components/Skeleton"
import { useWeather } from "../hooks/useWeather"

export function Home() {
  const {
    weather,
    forecast,
    isLoading,
    error,
    searchByCity,
    searchByLocation,
    lastCity,
  } = useWeather()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-300">
      <ThemeToggle />
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-3">
            <span className="text-5xl">🌤️</span>
            Weather Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Previsão do tempo em tempo real
          </p>
          {lastCity && !isLoading && (
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Última pesquisa: {lastCity}
            </p>
          )}
        </header>

        <SearchBar
          onSearch={searchByCity}
          onGetLocation={searchByLocation}
          isLoading={isLoading}
        />

        {error && (
          <div className="mt-6 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-center max-w-md mx-auto animate-fade-in">
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="mt-8">
            <WeatherCardSkeleton />
            <ForecastCardsSkeleton />
          </div>
        )}

        {weather && !isLoading && (
          <>
            <div className="mt-8">
              <WeatherCard data={weather} />
            </div>

            {forecast.length > 0 && (
              <>
                <ForecastCards data={forecast} />
                <ForecastChart data={forecast} />
              </>
            )}
          </>
        )}

        {!weather && !isLoading && !error && (
          <div className="mt-12 text-center text-gray-500 dark:text-gray-400 animate-fade-in">
            <div className="text-6xl mb-4">🌍</div>
            <p className="text-lg">
              Digite uma cidade ou permita o acesso à sua localização para ver o clima.
            </p>
          </div>
        )}

        <footer className="mt-12 text-center text-gray-400 dark:text-gray-500 text-sm">
          <p>
            Dados fornecidos por{" "}
            <a
              href="https://openweathermap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              OpenWeatherMap
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}
