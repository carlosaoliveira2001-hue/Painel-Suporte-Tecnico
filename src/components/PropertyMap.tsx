"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Property } from "@/types/property";
import { useEffect } from "react";

// Fix for default marker icons in Leaflet
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface PropertyMapProps {
  properties: Property[];
  selectedProperty?: Property | null;
}

function ChangeView({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function PropertyMap({ properties, selectedProperty }: PropertyMapProps) {
  const defaultCenter: [number, number] = [-23.5505, -46.6333]; // São Paulo
  const center = selectedProperty
    ? [selectedProperty.location.lat, selectedProperty.location.lng] as [number, number]
    : defaultCenter;

  return (
    <div className="h-full w-full rounded-xl overflow-hidden border border-gray-200">
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={[property.location.lat, property.location.lng]}
            icon={icon}
          >
            <Popup>
              <div className="p-1">
                <h4 className="font-bold">{property.title}</h4>
                <p className="text-sm">{property.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}</p>
                <a
                  href={`/imovel/${property.id}`}
                  className="text-blue-600 text-xs font-bold hover:underline"
                >
                  Ver mais
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
        {selectedProperty && <ChangeView center={[selectedProperty.location.lat, selectedProperty.location.lng]} zoom={15} />}
      </MapContainer>
    </div>
  );
}
