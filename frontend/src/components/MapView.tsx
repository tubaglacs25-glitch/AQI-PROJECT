import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'

const position = [28.6139, 77.2090]

export default function MapView({ aqi }: { aqi: number }) {
  const color = aqi <= 50 ? '#00e400' : aqi <= 100 ? '#ffff00' : aqi <= 150 ? '#ff7e00' : aqi <= 200 ? '#ff0000' : '#8f3f97'
  return (
    <MapContainer center={position} zoom={10} scrollWheelZoom={false} className="h-full w-full rounded-3xl">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <CircleMarker center={position} pathOptions={{ color, fillColor: color, fillOpacity: 0.45, radius: 45 }}>
        <Popup>
          <div className="text-sm">
            <strong>Current AQI:</strong> {aqi}
            <div>City center pollution hotspot</div>
          </div>
        </Popup>
      </CircleMarker>
    </MapContainer>
  )
}
