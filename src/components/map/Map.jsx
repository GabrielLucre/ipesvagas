import React, { useMemo } from "react";
import {
  MapContainer,
  ImageOverlay,
  useMap,
  Polygon,
  ZoomControl
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import mapImage from "../../assets/mapa-comdominio.png";

const STATUS_COLORS = {
  livre: '#9ca3af',
  disponivel: '#7ed957',
  aluguel: '#3b82f6',
  indisponivel: '#ef4444'
};

const AutoFitImage = ({ bounds }) => {
  const map = useMap();
  React.useEffect(() => {
    if (!map || !bounds) return;
    map.fitBounds(bounds, { padding: [20, 20], animate: false });
  }, [map, bounds]);
  return null;
};

const Map = ({ vagas = [], onSpotClick }) => {
  const width = 1373;
  const height = 768;
  const bounds = useMemo(() => [[0, 0], [height, width]], [width, height]);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#1a1a1a]">
      <MapContainer
        crs={L.CRS.Simple}
        bounds={bounds}
        center={[height / 2, width / 2]}
        zoom={-1}
        minZoom={-3}
        maxZoom={3}
        zoomControl={false}
        doubleClickZoom={false}
        style={{
          width: "100%",
          height: "100%",
          background: "#f9f1e6",
        }}
        maxBounds={bounds}
        maxBoundsViscosity={0.8}
        attributionControl={false}
      >
        <ImageOverlay
          url={mapImage}
          bounds={bounds}
        />

        <AutoFitImage bounds={bounds} />
        <ZoomControl position="bottomright"/>

        {vagas.map((vaga) => {
          const color = STATUS_COLORS[vaga.status] || STATUS_COLORS.livre;
          return (
            <Polygon
              key={vaga.id}
              positions={vaga.coords}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.6,
                weight: 2,
                opacity: 0.8,
              }}
              eventHandlers={{
                click: () => onSpotClick?.(vaga)
              }}
            />
          );
        })}
      </MapContainer>
    </div>
  );
};

export default Map;
