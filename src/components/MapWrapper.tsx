"use client";

import React, { useEffect, useState } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Waypoints data structure
export interface MapWaypoint {
  step: number;
  name: string;
  coords: [number, number];
  title: string;
  popupText: string;
}

export const waypoints: MapWaypoint[] = [
  {
    step: 1,
    name: "Al-Madinah al-Munawwarah",
    coords: [24.4672, 39.6111],
    title: "Origin: The Radiant City",
    popupText:
      "The ancestral cradle of the lineage. Tracing roots directly to the Holy Prophet ﷺ through Imam Ali, Bibi Fatima al-Zahra, Imam Hussein, Imam Ali Zain-ul-Abidin, and Imam Muhammad al-Baqir."
  },
  {
    step: 2,
    name: "Baghdad",
    coords: [33.3152, 44.3661],
    title: "Waypoint: Center of Islamic Scholarship",
    popupText:
      "The intellectual capital of the Islamic world, where early ancestors settled to master theology, jurisprudence, and spiritual disciplines."
  },
  {
    step: 3,
    name: "Bukhara, Uzbekistan",
    coords: [39.7747, 64.4286],
    title: "Waypoint: Overland Transit Route",
    popupText:
      "Overland migration path through Bukhara (Uzbekistan) traversed by Syed Muhammad Yusuf Burqa-Posh and early ancestors on the journey from Madinah toward India."
  },
  {
    step: 4,
    name: "Lahore",
    coords: [31.5204, 74.3587],
    title: "Waypoint: Early Subcontinent Entry",
    popupText:
      "The gateway to the northern plains of India through which Syed Muhammad Yusuf Burqa-Posh entered the subcontinent."
  },
  {
    step: 5,
    name: "Delhi, India",
    coords: [28.6139, 77.209],
    title: "Waypoint: Seat of Judicial & Spiritual Authority",
    popupText:
      "Home to Syed Uthman Sher Sawaar (Khalifah of Baba Fariduddin Ganjshakar, resting at Hazrat Nizamuddin Auliya's mosque) and Syed Abdul Raheem Mufti, appointed Qazi of Delhi."
  },
  {
    step: 6,
    name: "Jaunpur",
    coords: [25.7464, 82.6837],
    title: "Waypoint: Pre-Bihar Judicial Seat",
    popupText:
      "Celebrated as Shiraz-e-Hind, where Syed Abdul Raheem Mufti later served as Qazi of Jaunpur before his final resting place in Ajmer Sharif."
  },
  {
    step: 7,
    name: "Faridpur, Jehanabad, Bihar",
    coords: [25.2154, 84.9913],
    title: "Destination: The Ancestral Estate & Royal Jagir",
    popupText:
      "Founded under a Mughal Farman-e-Shahi awarded to Syed Muhammad Dawood after he supplied 20,000 soldiers to Prince Sikandar Bakht (son of Shah Alam I), named after his ancestor Syed Muhammad Farid."
  },
  {
    step: 8,
    name: "Makkah al-Mukarramah",
    coords: [21.3891, 39.8579],
    title: "Exile: Haji Shubrati's Pilgrimage & Retreat",
    popupText:
      "Following the 1857 uprising, Haji Syed Muhammad Shubrati (Syed Mir Majid Ali) departed via Chittagong, performed Hajj twice, and built a Ribat (guesthouse) in Makkah during his exile."
  },
  {
    step: 9,
    name: "Sadar Gali, Patna / Faridpur",
    coords: [25.5941, 85.1376],
    title: "Return: Continuation of the Legacy",
    popupText:
      "Return to Patna City and Faridpur—where Haji Shubrati built the 3-domed mosque and family graveyard in Khwaja Kalan (1261 AH) and pioneered Patna Municipality streetlights."
  }
];

const ARCGIS_TILE_URL =
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";
const OSM_FALLBACK_TILE_URL =
  "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

// Helper component to programmatically change map view with transitions
const ChangeMapView: React.FC<{ center: [number, number]; zoom: number }> = ({
  center,
  zoom
}) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1.2 });
  }, [center, zoom, map]);
  return null;
};

interface MapWrapperProps {
  activeStep: number;
  onSelectWaypoint: (step: number) => void;
}

const MapWrapper: React.FC<MapWrapperProps> = ({
  activeStep,
  onSelectWaypoint
}) => {
  const [useFallbackTiles, setUseFallbackTiles] = useState<boolean>(false);

  // Derive map center and zoom directly from activeStep (defaulting to Bihar [25.3, 85.0])
  const activePoint = waypoints.find((w) => w.step === activeStep);
  const mapCenter: [number, number] = activePoint
    ? activePoint.coords
    : [25.3, 85.0];
  const mapZoom: number = activePoint
    ? activeStep === 7 || activeStep === 9
      ? 7
      : 5
    : 4;

  // Create custom marker icons using L.divIcon to prevent broken Next.js image assets
  const getCustomIcon = (stepNumber: number) => {
    const isActive = activeStep === stepNumber;
    return L.divIcon({
      html: `
        <div class="relative flex items-center justify-center" style="transform: translate(0, 0);">
          ${isActive ? '<span class="absolute inline-flex h-8 w-8 rounded-full bg-[#C5A059] opacity-50 animate-ping"></span>' : ""}
          <div class="relative w-6 h-6 rounded-full border-2 flex items-center justify-center font-sans font-bold text-[10px] shadow-md transition-all duration-300 ${
            isActive
              ? "bg-[#C5A059] border-[#E2C374] text-[#071624] scale-110"
              : "bg-[#0d233a] border-[#C5A059]/60 text-[#FDFBF7] hover:border-[#C5A059]"
          }">
            ${stepNumber}
          </div>
        </div>
      `,
      className: "custom-leaflet-icon",
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -12]
    });
  };

  // Compile coordinates for the Polyline
  const polylinePositions = waypoints.map((w) => w.coords);

  return (
    <div
      dir="ltr"
      className="notranslate historical-map w-full h-full relative rounded-md overflow-hidden bg-cream-base/10 shadow-lg border border-gold-base/20"
    >
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        scrollWheelZoom={false}
        className="w-full h-full min-h-[400px] lg:min-h-[500px]"
      >
        <ChangeMapView center={mapCenter} zoom={mapZoom} />

        {/* Zero-API-key ArcGIS World Street Map with automatic OpenStreetMap fallback */}
        <TileLayer
          key={useFallbackTiles ? "osm-fallback" : "arcgis-primary"}
          attribution={
            useFallbackTiles
              ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              : "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ"
          }
          url={useFallbackTiles ? OSM_FALLBACK_TILE_URL : ARCGIS_TILE_URL}
          eventHandlers={{
            tileerror: () => {
              if (!useFallbackTiles) {
                setUseFallbackTiles(true);
              }
            }
          }}
        />

        {/* Dashed Gold Polyline Path along Waypoints */}
        <Polyline
          positions={polylinePositions}
          pathOptions={{
            color: "#9C7A3C",
            weight: 3,
            dashArray: "5, 10",
            opacity: 0.9
          }}
        />

        {/* Chronological Waypoint Markers */}
        {waypoints.map((point) => (
          <Marker
            key={point.step}
            position={point.coords}
            icon={getCustomIcon(point.step)}
            eventHandlers={{
              click: () => {
                onSelectWaypoint(point.step);
              }
            }}
          >
            <Popup closeButton={false}>
              <div className="p-1 font-sans text-stone-900">
                <div className="flex items-center gap-2 mb-1.5 border-b border-gold-base/20 pb-1">
                  <span className="w-4 h-4 rounded-full bg-lapis-base border border-gold-base flex items-center justify-center text-[9px] text-gold-light font-bold">
                    {point.step}
                  </span>
                  <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-lapis-base">
                    {point.name}
                  </h4>
                </div>
                <p className="text-[10px] uppercase font-bold text-gold-dark mb-1">
                  {point.title}
                </p>
                <p className="text-[11px] leading-relaxed text-stone-700 font-light italic">
                  {point.popupText}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapWrapper;
