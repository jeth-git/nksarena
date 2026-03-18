import { GoogleMap, useJsApiLoader } from "@react-google-maps/api"
import { useCallback, useState} from "react"

const containerStyle = {
  width: '400px',
  height: '400px',
}

const center = {
  lat: -3.745,
  lng: -38.523,
}

function MyMap() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AlzaSyAGBLE7fDGdnVnRQhFhza_q2XmT6eJKtJK',
  })

  const [, setMap] = useState(null)

  const onLoad = useCallback(function callback(map: any) {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    const bounds = new window.google.maps.LatLngBounds(center)
    map.fitBounds(bounds)

    setMap(map)
  }, [])

  const onUnmount =useCallback(function callback(_: any) {
    setMap(null)
  }, [])


    return isLoaded ? (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={10}
            onLoad={onLoad}
            onUnmount={onUnmount}
        >
        {/* Child components, such as markers, info windows, etc. */}
        <></>
        </GoogleMap>
    ) : (
        <></>
    )
}

export default MyMap