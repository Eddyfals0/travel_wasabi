import { useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { DESTINATIONS } from '../data/itinerary';

// Fix Leaflet default icon path issue with Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function createCustomIcon(dest, isActive) {
    const size = isActive ? 44 : 36;
    const scale = isActive ? 1.2 : 1;
    const html = `
    <div style="
      width:${size}px;height:${size}px;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg) scale(${scale});
      background:${dest.color};
      display:flex;align-items:center;justify-content:center;
      border:2px solid rgba(255,255,255,0.4);
      box-shadow:0 4px 20px rgba(0,0,0,0.7),0 0 0 ${isActive ? 6 : 4}px ${dest.color}33;
      transition:all 0.25s ease;
      position:relative;
    ">
      <span style="transform:rotate(45deg);font-size:${isActive ? 16 : 14}px;line-height:1;">${dest.emoji}</span>
      ${isActive ? `<div style="
        position:absolute;width:100%;height:100%;border-radius:50% 50% 50% 0;
        border:2px solid ${dest.color};
        animation:ping 1.5s ease-out infinite;
        opacity:0.5;
      "></div>` : ''}
    </div>
    <style>
      @keyframes ping { 0% { transform: scale(1); opacity:.5;} 100%{transform:scale(2.2);opacity:0;} }
    </style>
  `;
    return L.divIcon({
        html,
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size],
        popupAnchor: [0, -size],
    });
}

function MapController({ activeId }) {
    const map = useMap();
    useEffect(() => {
        if (activeId) {
            const dest = DESTINATIONS.find((d) => d.id === activeId);
            if (dest) map.flyTo(dest.coords, 10, { duration: 1.2, easeLinearity: 0.3 });
        } else {
            map.flyTo([33.5, 135.5], 5.4, { duration: 1.2 });
        }
    }, [activeId, map]);
    return null;
}

function MarkersLayer({ activeId, onSelect }) {
    const map = useMap();
    const markersRef = useRef({});

    useEffect(() => {
        // Clear old markers
        Object.values(markersRef.current).forEach((m) => m.remove());
        markersRef.current = {};

        DESTINATIONS.forEach((dest) => {
            const isActive = dest.id === activeId;
            const icon = createCustomIcon(dest, isActive);
            const marker = L.marker(dest.coords, { icon, zIndexOffset: isActive ? 1000 : 0 });

            // Tooltip
            marker.bindTooltip(
                `<div style="
          background:rgba(8,12,20,0.95);
          border:1px solid rgba(255,255,255,0.12);
          border-radius:8px;padding:6px 10px;
          font-family:Inter,sans-serif;
          font-size:12px;font-weight:600;color:#f0f4ff;
          pointer-events:none;
        ">${dest.emoji} ${dest.city}</div>`,
                { permanent: false, sticky: true, opacity: 1, className: 'custom-tooltip' }
            );

            marker.on('click', () => onSelect(dest.id));
            marker.addTo(map);
            markersRef.current[dest.id] = marker;
        });

        return () => {
            Object.values(markersRef.current).forEach((m) => m.remove());
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeId, map]);

    return null;
}

function TravelPath() {
    const positions = DESTINATIONS.map((d) => d.coords);
    return (
        <Polyline
            positions={positions}
            pathOptions={{
                color: 'rgba(60,60,80,0.55)',
                weight: 2.5,
                dashArray: '7 9',
                lineCap: 'round',
            }}
        />
    );
}

export default function MapView({ activeId, onSelect }) {
    return (
        <div className="map-container">
            <MapContainer
                center={[33.5, 135.5]}
                zoom={5.4}
                zoomControl={false}
                attributionControl={false}
                style={{ width: '100%', height: '100%' }}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    subdomains="abcd"
                />
                <MapController activeId={activeId} />
                <MarkersLayer activeId={activeId} onSelect={onSelect} />
                <TravelPath />
            </MapContainer>
        </div>
    );
}
