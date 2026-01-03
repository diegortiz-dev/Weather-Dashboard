export function useGeolocation() {
  const getLocation = (): Promise<GeolocationCoordinates> =>
    new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err)
      )
    })

  return { getLocation }
}
