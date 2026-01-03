export function WeatherCardSkeleton() {
  return (
    <div className="bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-xl p-6 max-w-md mx-auto animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-8 w-32 bg-gray-200 dark:bg-gray-600 rounded skeleton"></div>
          <div className="h-4 w-20 bg-gray-200 dark:bg-gray-600 rounded mt-2 skeleton"></div>
        </div>
        <div className="w-24 h-24 bg-gray-200 dark:bg-gray-600 rounded-full skeleton"></div>
      </div>

      <div className="mt-4">
        <div className="h-16 w-28 bg-gray-200 dark:bg-gray-600 rounded skeleton"></div>
        <div className="h-4 w-40 bg-gray-200 dark:bg-gray-600 rounded mt-2 skeleton"></div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-200/50 dark:bg-gray-600/50 rounded-lg p-3">
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-500 rounded skeleton"></div>
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-500 rounded mt-2 skeleton"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ForecastCardsSkeleton() {
  return (
    <div className="mt-6 max-w-4xl mx-auto">
      <div className="h-6 w-64 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 skeleton"></div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 animate-pulse">
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded mx-auto skeleton"></div>
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mt-2 skeleton"></div>
            <div className="h-8 w-12 bg-gray-200 dark:bg-gray-700 rounded mx-auto mt-2 skeleton"></div>
            <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded mx-auto mt-2 skeleton"></div>
          </div>
        ))}
      </div>
    </div>
  )
}
