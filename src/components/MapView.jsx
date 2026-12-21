import { useMemo } from "react";
import L from "leaflet";
import {
  CircleMarker,
  GeoJSON,
  LayersControl,
  MapContainer,
  ScaleControl,
  TileLayer
} from "react-leaflet";

const MAPTILER_KEY = "Y9KJbkXF4ObUWmvEpf6s";
const MAPTILER_STYLE_ID = "d7ae625d-6061-4ee2-803c-1b07fbe1b864";

const COLORS = {
  "Linea 1 de Metro": "#008000",
  "Linea 2 de Metro": "#0000FF",
  "Linea 3 de Metro": "#FF0000",
  "Linea 4 de Metro": "#FFFF00",
  "Metrocentro": "#40E0D0"
};

const number = value => value == null || value === ""
  ? "No disponible"
  : Number.isFinite(Number(value))
    ? Number(value).toLocaleString("es-ES", { maximumFractionDigits: 2 })
    : value;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function lineCategory(name = "") {
  if (name === "Metrocentro") return "metrocentro";
  if (name.includes("Cercanías")) return "cercanias";
  if (name.includes("Tranvía")) return "tranvia";
  if (name.includes("Metro")) return "metro";
  return "other";
}

function lineColor(name = "") {
  if (COLORS[name]) return COLORS[name];
  if (name.includes("Cercanías")) return "#8B008B";
  if (name.includes("Tranvía")) return "#FFA500";
  return "#777777";
}

function StationPoints({ data }) {
  return (
    <GeoJSON
      key="stations"
      data={data}
      pointToLayer={(_feature, latlng) => L.circleMarker(latlng, {
        radius: 5,
        fillColor: "#EE82EE",
        color: "#000000",
        weight: 1,
        opacity: 1,
        fillOpacity: 0.8
      })}
      onEachFeature={(feature, layer) => {
        const p = feature.properties || {};
        layer.bindPopup(`
          <div style="text-align:center">
            <h3>${escapeHtml(p.nombre || "Estación")}</h3>
          </div>
          <hr />
          <table>
            <tr><td>Línea: ${escapeHtml(p.linea || "—")}</td></tr>
            <tr><td>Zona: ${escapeHtml(p.lugar || "—")}</td></tr>
            <tr><td>Da potencial servicio a ${number(p.poblacion)} habitantes</td></tr>
          </table>
        `, { minWidth: 150, maxWidth: 200 });
      }}
    />
  );
}

function LineLayer({ features, groupName }) {
  if (!features.length) return null;

  return (
    <GeoJSON
      data={{ type: "FeatureCollection", features }}
      style={feature => ({
        color: lineColor(feature.properties?.linea),
        weight: lineCategory(feature.properties?.linea) === "metro" ? 6 : 4,
        opacity: 0.9
      })}
      onEachFeature={(feature, layer) => {
        layer.bindPopup(
          `<div style="text-align:center"><h6>${escapeHtml(feature.properties?.linea || groupName)}</h6></div>`,
          { minWidth: 150, maxWidth: 200 }
        );
      }}
    />
  );
}

function MapLegend() {
  return (
    <div className="map-legend">
      <h4>Líneas ferroviarias</h4>
      <div><i style={{ background: "#008000" }} /><span>Línea 1 Metro</span></div>
      <div><i style={{ background: "#0000FF" }} /><span>Línea 2 Metro</span></div>
      <div><i style={{ background: "#FF0000" }} /><span>Línea 3 Metro</span></div>
      <div><i style={{ background: "#FFFF00" }} /><span>Línea 4 Metro</span></div>
      <div><i style={{ background: "#40E0D0" }} /><span>Metrocentro</span></div>
      <div><i style={{ background: "#FFA500" }} /><span>Línea Tranvía</span></div>
      <div><i style={{ background: "#8B008B" }} /><span>Línea Cercanías</span></div>
    </div>
  );
}

export default function MapView({ estaciones, lineas, distritos, selectedLine }) {
  const groupedLines = useMemo(() => {
    const groups = { metro: [], metrocentro: [], tranvia: [], cercanias: [] };

    (lineas?.features || []).forEach(feature => {
      const category = lineCategory(feature.properties?.linea);
      if (groups[category]) groups[category].push(feature);
    });

    return groups;
  }, [lineas]);

  const filteredStations = useMemo(() => ({
    type: "FeatureCollection",
    features: (estaciones?.features || []).filter(feature =>
      selectedLine === "Todos" || feature.properties?.linea === selectedLine
    )
  }), [estaciones, selectedLine]);

  return (
    <MapContainer
      center={[37.378944, -5.980278]}
      zoom={12}
      className="map"
      scrollWheelZoom
    >
      <LayersControl position="topright" collapsed={false}>
        <LayersControl.BaseLayer name="OpenStreetMap">
          <TileLayer
            attribution='Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer checked name="MapTiler">
          <TileLayer
            attribution='&copy; <a href="https://www.maptiler.com/copyright/" target="_blank" rel="noreferrer">MapTiler</a> &copy; OpenStreetMap contributors'
            url={`https://api.maptiler.com/maps/${MAPTILER_STYLE_ID}/{z}/{x}/{y}.png?key=${MAPTILER_KEY}`}
            tileSize={512}
            zoomOffset={-1}
            maxZoom={20}
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="CARTO">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            subdomains="abcd"
            maxZoom={20}
          />
        </LayersControl.BaseLayer>

        <LayersControl.Overlay checked name="Líneas de Metro">
          <LineLayer features={groupedLines.metro} groupName="Metro" />
        </LayersControl.Overlay>

        <LayersControl.Overlay checked name="Metrocentro">
          <LineLayer features={groupedLines.metrocentro} groupName="Metrocentro" />
        </LayersControl.Overlay>

        <LayersControl.Overlay checked name="Líneas de Tranvía metropolitano">
          <LineLayer features={groupedLines.tranvia} groupName="Tranvía" />
        </LayersControl.Overlay>

        <LayersControl.Overlay checked name="Líneas de Cercanías">
          <LineLayer features={groupedLines.cercanias} groupName="Cercanías" />
        </LayersControl.Overlay>

        <LayersControl.Overlay checked name="Celdas de población">
          <GeoJSON
            data={distritos}
            style={() => ({
              color: "black",
              weight: 1,
              fillOpacity: 0
            })}
          />
        </LayersControl.Overlay>
      </LayersControl>

      <StationPoints data={filteredStations} />
      <ScaleControl position="bottomleft" maxWidth={200} metric imperial={false} />
      <div className="leaflet-bottom leaflet-right map-legend-container">
        <MapLegend />
      </div>
    </MapContainer>
  );
}
