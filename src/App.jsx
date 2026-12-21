import { useEffect, useRef, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { createMap } from "./map.js";
import { loadMetroData } from "./services/api.js";
import sidebarHtml from "./sidebar.html?raw";

const AUTHOR_URL = "https://www.uned.es/universidad/docentes/geografia-historia/joaquin-osorio-arjona.html";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const mapRef = useRef(null);
  const sidebarRef = useRef(null);
  const controller = useRef(null);

  useEffect(() => {
    loadMetroData().then(setData).catch(err => setError(err.message));
  }, []);

  useEffect(() => {
    // Nodos nuevos en cada montaje, para no duplicar los eventos del panel.
    sidebarRef.current.innerHTML = sidebarHtml;
    sidebarRef.current.className = "sidebar collapsed";
    if (!data) return;
    controller.current = createMap(mapRef.current, sidebarRef.current, data);
    return () => controller.current.map.remove();
  }, [data]);

const lines = [...new Set(data?.lineas.features.map(f => f.properties.linea))]
  .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
  return (
    <>
      <header>
        <h1>Mapa de propuesta de la red completa de transporte ferroviario del Área Metropolitana de Sevilla</h1>
      </header>
      {/* Misma anidación que genera el navegador a partir del index original */}
      <div className="container-fluid" align="right">
        <span>
          <form onSubmit={e => e.preventDefault()}>
            <div id="formulario">
              <select id="lineSelector" name="customers" onChange={e => controller.current?.filterStations(e.target.value)}>
                <option value="Todos">Todos</option>
                {lines.map(line => <option key={line} value={line}>{line}</option>)}
              </select>
              <div>
                {error && <p>{error}</p>}
                <div id="sidebar" ref={sidebarRef} className="sidebar collapsed" />
                <div id="map" ref={mapRef} className="sidebar-map" />
                <div style={{ textAlign: "right" }}>
                  <p style={{ color: "white" }}><strong>Autor: Joaquín Osorio Arjona (Doctor en Geografía, Profesor en la UNED). <a href={AUTHOR_URL}>{AUTHOR_URL}</a></strong></p>
                </div>
              </div>
            </div>
          </form>
        </span>
      </div>
      <SpeedInsights />
    </>
  );
}
