"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Coordinates } from "@/types";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapProps {
  center: Coordinates;
  zoom?: number;
  markers?: Array<{
    position: Coordinates;
    title: string;
    description?: string;
    number?: number;
  }>;
  className?: string;
}

export default function Map({
  center,
  zoom = 15,
  markers = [],
  className = "",
}: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView(
      [center.lat, center.lng],
      zoom
    );

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center.lat, center.lng, zoom]);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add new markers
    markers.forEach((marker, index) => {
      const markerIcon = marker.number
        ? L.divIcon({
            html: `<div class="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold border-2 border-white shadow-lg">${marker.number}</div>`,
            className: "",
            iconSize: [32, 32],
            iconAnchor: [16, 16],
          })
        : undefined;

      const leafletMarker = L.marker(
        [marker.position.lat, marker.position.lng],
        markerIcon ? { icon: markerIcon } : undefined
      ).addTo(map);

      const popupContent = `
        <div class="font-sans">
          <div class="font-semibold text-gray-900 mb-1">${marker.title}</div>
          ${marker.description ? `<div class="text-sm text-gray-600">${marker.description}</div>` : ""}
        </div>
      `;

      leafletMarker.bindPopup(popupContent);
    });

    // Fit bounds to show all markers if there are multiple
    if (markers.length > 1) {
      const bounds = L.latLngBounds(
        markers.map((m) => [m.position.lat, m.position.lng])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [markers]);

  return (
    <div
      ref={mapContainerRef}
      className={`rounded-xl overflow-hidden ${className}`}
      style={{ minHeight: "400px" }}
    />
  );
}
