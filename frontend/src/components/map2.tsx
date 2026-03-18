
import {useJsApiLoader, GoogleMap, Marker} from "@react-google-maps/api"
import { useState } from "react"

const center = {lat: 48.8584, lng: 2.2945}

const Map2 = () => {
    const [map, setMap] = useState(null)

    const {isLoaded} = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    })

    if(!isLoaded) {
        return <div>Loading...</div>
    }
  return (
    
    <div>
      <div className="w-full h-[400px] mt-10">
        <GoogleMap
            
            zoom={15}
            mapContainerStyle={{width: '100%', height: "100%"}}
            center={center}
            options={{
                zoomControl: false,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
            }}
            onLoad={(map: any) => setMap(map)}
        >
            {/* displaying markers, or directions */}
            <Marker position={center}/>
        </GoogleMap>
      </div>
    </div>
  )
}

export default Map2
