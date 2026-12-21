import L from "./leaflet-global.js";
import "sidebar-v2/js/leaflet-sidebar.js";
import "@maplibre/maplibre-gl-leaflet";

const MAPTILER_STYLE = "https://api.maptiler.com/maps/d7ae625d-6061-4ee2-803c-1b07fbe1b864/style.json?key=Y9KJbkXF4ObUWmvEpf6s";
const marker = { radius: 5, fillColor: "#EE82EE", color: "#000", weight: 1, opacity: 1, fillOpacity: 0.8 };
const popupSize = { minWidth: 150, maxWidth: 200 };

const esc = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export function createMap(container, sidebar, { estaciones, lineas, distritos }) {
  const map = L.map(container).setView([37.378944, -5.980278], 12);

  const maptiler = L.maplibreGL({
    style: MAPTILER_STYLE,
    attribution: '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'
  }).addTo(map);

  L.control.sidebar(sidebar).addTo(map);

  const celdas = L.geoJSON(distritos, { style: { color: "black", weight: 1, fillOpacity: 0 } }).addTo(map);
  const puntos = L.layerGroup().addTo(map);

  const lineLayer = (match, color, weight) => L.geoJSON(lineas, {
    filter: f => match(f.properties.linea),
    style: { color, weight },
    onEachFeature: (f, layer) => layer.bindPopup(
      `<div style='text-align: center'><h6>${esc(f.properties.linea)}</h6></div>`, popupSize)
  });
  const exact = name => linea => linea === name;

  const metro = L.layerGroup([
    lineLayer(exact("Linea 1 de Metro"), "#008000", 6),
    lineLayer(exact("Linea 2 de Metro"), "#0000FF", 6),
    lineLayer(exact("Linea 3 de Metro"), "#FF0000", 6),
    lineLayer(exact("Linea 4 de Metro"), "#FFFF00", 6)
  ]).addTo(map);
  const metrocentro = lineLayer(exact("Metrocentro"), "#40E0D0", 4);
  const tranvia = lineLayer(l => ["Tranvía de Dos Hermanas", "Tranvía de Alcalá", "Tranvía del Aljarafe 1", "Tranvía del Aljarafe 2", "Tranvía del Norte"].includes(l), "#FFA500", 4);
  const cercanias = lineLayer(l => /^Linea C[1-7] Cercanías$/.test(l), "#8B008B", 4);

  function filterStations(linea) {
    puntos.clearLayers();
    puntos.addLayer(L.geoJSON(estaciones, {
      filter: f => linea === "Todos" || f.properties.linea === linea,
      pointToLayer: (_f, latlng) => L.circleMarker(latlng, marker),
      onEachFeature: (f, layer) => {
        const p = f.properties;
        layer.bindPopup(`<div style='text-align: center'><h3>${esc(p.nombre)}</h3></div><hr><table><tr><td>Línea: ${esc(p.linea)}</td></tr><tr><td>Zona: ${esc(p.lugar)}</td></tr><tr><td>Da potencial servicio a ${esc(p.poblacion)} habitantes</td></tr></table>`, popupSize);
      }
    }));
  }
  filterStations("Todos");

  L.control.layers(
    {
      OpenStreetMap: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18, attribution: "Map data &copy; OpenStreetMap contributors"
      }),
      Maptile: maptiler,
      CARTO: L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd", maxZoom: 20
      })
    },
    {
      "Líneas de Metro": metro,
      "Metrocentro": metrocentro,
      "Líneas de Tranvía metropolitano": tranvia,
      "Líneas de Cercanías": cercanias,
      "Celdas de población": celdas
    },
    { collapsed: false }
  ).addTo(map);

  const legend = L.control({ position: "bottomright" });
  legend.onAdd = () => {
    const div = L.DomUtil.create("div", "legend");
    div.innerHTML = "<h4>Líneas ferroviarias</h4>" + [
      ["#008000", "Línea 1 Metro"], ["#0000FF", "Línea 2 Metro"], ["#FF0000", "Línea 3 Metro"],
      ["#FFFF00", "Línea 4 Metro"], ["#40E0D0", "Metrocentro"], ["#FFA500", "Línea Tranvía"],
      ["#8B008B", "Línea Cercanías"]
    ].map(([c, t]) => `<i style="background: ${c}"></i><span>${t}</span><br>`).join("");
    return div;
  };
  legend.addTo(map);
  L.control.scale({ position: "bottomleft", maxWidth: 200, imperial: false }).addTo(map);

  return { map, filterStations };
}
