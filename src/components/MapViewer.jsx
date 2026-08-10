import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const createStrategyIcon = (type) => {
  let bg = '#8c3b1e'; 
  let symbol = '🏛️';
  if (type === 'battle') { bg = '#991b1b'; symbol = '⚔️'; }
  if (type === 'trade') { bg = '#1d4ed8'; symbol = '⚓'; }
  if (type === 'monument') { bg = '#854d0e'; symbol = '🪨'; }

  return L.divIcon({
    className: 'strategy-pin',
    html: `<div style="background-color: #fbf7f0; border: 2px solid ${bg}; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.4); font-size: 12px;">${symbol}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

function MapFlyTo({ coordinates, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(coordinates, zoom, { duration: 1.5 });
  }, [coordinates, zoom, map]);
  return null;
}

export default function MapViewer({ currentStep }) {
  return (
    <div className="sticky top-12 h-[82vh] w-full rounded-sm overflow-hidden border-4 border-double border-[#b59b75] shadow-xl bg-[#f4ecdf] p-1.5 relative">
      
      {/* Legend */}
      <div className="absolute top-4 right-4 z-[1000] bg-[#fdfbf7] border border-[#c4b39b] p-2.5 rounded shadow-sm text-[11px] font-serif text-[#4a3b2c] pointer-events-none w-36">
        <div className="font-bold text-[#8c3b1e] mb-1.5 uppercase tracking-widest border-b border-[#e2d5c3] pb-1">Map Key</div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2"><span>🏛️</span> <span>Capital</span></div>
          <div className="flex items-center gap-2"><span>⚔️</span> <span>Battle</span></div>
          <div className="flex items-center gap-2"><span>⚓</span> <span>Trade Hub</span></div>
          <div className="flex items-center gap-2"><span>🪨</span> <span>Monument</span></div>
        </div>
      </div>

      <div className="h-full w-full rounded-sm overflow-hidden border border-[#c4b39b] relative">
        <MapContainer center={currentStep.coordinates} zoom={currentStep.zoom} scrollWheelZoom={false} className="h-full w-full" zoomControl={true}>
          <TileLayer
            attribution='&copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <MapFlyTo coordinates={currentStep.coordinates} zoom={currentStep.zoom} />
          
          {/* Spheres of Influence instead of jagged polygons */}
          {currentStep.territories && currentStep.territories.map((territory, idx) => (
            <Circle 
              key={idx}
              center={currentStep.coordinates} 
              radius={250000} /* Radius in meters - adjust based on kingdom size */
              pathOptions={{ 
                fillColor: territory.color, 
                fillOpacity: 0.25, 
                color: territory.color, 
                weight: 2, 
                dashArray: '5, 5' 
              }}
            >
              <Popup>
                <div className="font-serif text-[#2b2318] p-1 font-bold">
                  {territory.name} Territory
                </div>
              </Popup>
            </Circle>
          ))}

          {/* Strategic Markers */}
          {currentStep.markers && currentStep.markers.map((marker, idx) => (
            <Marker key={idx} position={marker.coords} icon={createStrategyIcon(marker.type)}>
              <Popup>
                <div className="font-serif text-[#2b2318] p-1">
                  <span className="text-[9px] uppercase font-bold text-[#8c3b1e] tracking-wider block">
                    {marker.type}
                  </span>
                  <h4 className="font-bold text-xs mt-0.5">{marker.name}</h4>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}