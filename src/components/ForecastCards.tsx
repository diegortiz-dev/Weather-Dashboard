import type { ForecastItem } from "../types/weather"

interface ForecastCardsProps {
  data: ForecastItem[]
}

export function ForecastCards({ data }: ForecastCardsProps) {
  return (
    <div className="mt-6 max-w-4xl mx-auto animate-fade-in">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        Previsão para os próximos dias
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {data.map((item, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${item.icon}@2x.png`
          
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 text-center hover:shadow-lg dark:hover:shadow-gray-900/50 transition-all hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300 capitalize">
                {item.date}
              </p>
              <img
                src={iconUrl}
                alt={item.description}
                className="w-16 h-16 mx-auto"
              />
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{item.temp}°</p>
              <div className="flex justify-center gap-2 text-xs text-gray-500 mt-1">
                <span className="text-blue-500 dark:text-blue-400">↓{item.temp_min}°</span>
                <span className="text-red-500 dark:text-red-400">↑{item.temp_max}°</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-2 truncate">
                {item.description}
              </p>
              <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400 dark:text-gray-500">
                <div className="flex justify-between">
                  <span>💧 {item.humidity}%</span>
                  <span>💨 {item.wind_speed.toFixed(1)}m/s</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
