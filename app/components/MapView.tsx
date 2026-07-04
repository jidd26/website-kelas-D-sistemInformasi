"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Circle, Popup } from "react-leaflet";
import L from "leaflet";

const KAMPUS_LAT = -1.6064595279808758;    
const KAMPUS_LNG =  103.50868104828861;
const GEOFENCE_RADIUS = 400;

export default function MapView() {
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fix icon — HARUS di dalam component
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconUrl: "/marker-icon.png",
      iconRetinaUrl: "/marker-icon-2x.png",
      shadowUrl: "/marker-shadow.png",
    });

    // Geolocation
    if (!navigator.geolocation) {
      setError("GPS tidak didukung");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => {
        console.error(err);
        setError("Gagal ambil lokasi");
      },
      { timeout: 10000 }
    );
  }, []);

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={userPos || [KAMPUS_LAT, KAMPUS_LNG]}
        zoom={16}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Circle
          center={[KAMPUS_LAT, KAMPUS_LNG]}
          radius={GEOFENCE_RADIUS}
          pathOptions={{ color: "#1a1a2e", fillColor: "#1a1a2e", fillOpacity: 0.1 }}
        />

        {userPos && (
          <Marker position={userPos}>  {/* ← hapus icon prop, pakai default */}
            <Popup>Posisi Anda</Popup>
          </Marker>
        )}
      </MapContainer>

      {error && (
        <div className="absolute bottom-2 left-2 right-2 bg-red-50 text-red-500 text-xs px-3 py-2 rounded-xl text-center">
          {error}
        </div>
      )}
    </div>
  );
}