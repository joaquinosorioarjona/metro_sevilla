const panes = {
  inicio: {
    title: "Red ferroviaria completa de Sevilla",
    body: <>
      <p className="lorem">El Área Metropolitana de Sevilla es una de las aglomeraciones urbanas con menor desarrollo de su trazado ferroviario, traduciéndose en una gran falta de conectividad entre zonas, mayores tiempos de desplazamiento de los ciudadanos a sus lugares de trabajo o residencia, una gran congestión de tráfico rodado y niveles insostenibles de contaminación y polución.</p>
      <p className="lorem">A día de hoy, la red de Metro de Sevilla solo cuenta con la línea 1 de Metro. A corto plazo solo hay planes de realizar el trazado norte de la Línea 3, mientras que la Línea 2 corre peligro de quedar congelada otros 20 años. Este mapa no solo muestra la línea completa de Metro, sino que recoge la propuesta de SevillaQuiereMetro de conectar las líneas 1 y 2 en Nervión y Santa Justa para aumentar así la interconectividad entre zonas. El mapa también recoge la línea completa de Metrocentro, que se extendería de Santa Justa a la Encarnación para volver a Plaza Nueva y convertirla en una línea circular que puede favorecer la movilidad turística.</p>
      <p className="lorem">Además, el mapa incorpora las propuestas de Tranvías de Dos Hermanas y Alcalá, corrobora la importancia de la creación de la estación de Cercanías de Casilla de los Pinos, y elabora una simplificación de la Línea de Tranvía del Aljarafe, teniendo en cuenta la propuesta de expansión de la Línea 2 de Metro a Ginés, y la elaboración de dos ramales de la Línea 2 de Cercanías que conducirían a Bormujos y La Puebla del Río. De este modo, se busca no solo favorecer la movilidad entre los pueblos del Aljarafe y Sevilla, sino también entre ellos mismos. Además, se propone una cuarta línea de tranvía que conecte el Hospital San Lázaro con la estación de Cercanías de San Jerónimo y llegue hasta la Rinconada, conectando la Algaba.</p>
      <p className="lorem">Por último, se propone una mejora de la red de Cercanías basada en la propuesta de la Asociación para la Igualdad y la Mejora del Transporte (Apimt), pero unificando líneas para aumentar la competitividad y el flujo de viajeros. De este modo, además de la expansión de la Línea 2 y su ramal al Aljarafe, se propone la conexión directa entre el centro de Sevilla y el Aeropuerto (el cual no cuenta actualmente con ninguna conexión ferroviaria con la ciudad), la creación de una línea que lleve a Alcalá de Guadaira y Carmona, y la transformación de la línea de Media Distancia Utrera-Marchena-Osuna a una línea de Cercanías. Finalmente, se propone que la línea a Alcalá de Guadaira sea una línea semicircular que la conecte tanto con Sevilla como Dos Hermanas, siendo clave para ello la estación existente de Pio Palmete.</p>
    </>
  },
  planos: {
    title: "Planos actuales",
    body: <>
      <p><a href="/images/plano_metro.jpg" target="_blank" rel="noreferrer"><img src="/images/plano_metro.jpg" alt="Plano del Metro de Sevilla" /></a></p>
      <p><a href="/images/plano_cercanias.png" target="_blank" rel="noreferrer"><img src="/images/plano_cercanias.png" alt="Plano de Cercanías de Sevilla" /></a></p>
    </>
  },
  poblacion: {
    title: "Población",
    body: <>
      <h4>El Área Metropolitana de Sevilla cuenta con una población de aproximadamente 1.548.741 habitantes según datos del INE de 2021.</h4>
      <h5>Sevilla (total: 756.026 habitantes)</h5>
      <ul>
        <li>Distrito Este-Alcosa-Torreblanca: 153.678 habitantes</li>
        <li>Distrito Cerro Amate: 90.433 habitantes</li>
        <li>Distrito Sur: 75.620 habitantes</li>
        <li>Distrito Macarena: 74.576 habitantes</li>
        <li>Distrito Norte: 71.963 habitantes</li>
        <li>Distrito San Pablo-Santa Justa: 66.600 habitantes</li>
        <li>Distrito Casco Histórico: 60.437 habitantes</li>
        <li>Distrito Nervión: 51.578 habitantes</li>
        <li>Distrito Triana: 48.948 habitantes</li>
        <li>Distrito Bellavista-La Palmera: 35.785 habitantes</li>
        <li>Distrito Los Remedios: 27.009 habitantes</li>
      </ul>
      <h5>Dos Hermanas (total: 133.964 habitantes)</h5>
      <ul>
        <li>Dos Hermanas centro: 96.931 habitantes</li>
        <li>Montequinto: 35.698 habitantes</li>
        <li>Fuente del Rey: 1.285 habitantes</li>
        <li>Marismas y Puntales-Adriano: 50 habitantes</li>
        <li>Entrenúcleos: en construcción</li>
      </ul>
      <h5>Alcalá de Guadaira: 75.546 habitantes</h5>
      <h5>Conurbación del Aljarafe: (total: 249.113 habitantes)</h5>
      <ul>
        <li>Mairena del Aljarafe: 46.555 habitantes</li>
        <li>Coria del Río: 30.908 habitantes</li>
        <li>Camas: 27.560 habitantes</li>
        <li>Tomares: 25.455 habitantes</li>
        <li>Bormujos: 22.180 habitantes</li>
        <li>San Juan de Aznalfarache: 21.774 habitantes</li>
        <li>Castilleja de la Cuesta: 17.516 habitantes</li>
        <li>Gines: 13.428 habitantes</li>
        <li>Gelves: 10.183 habitantes</li>
        <li>Palomares del Río: 8.843 habitantes</li>
        <li>Santiponce: 8.538 habitantes</li>
        <li>Valencina de la Concepción: 7.776 habitantes</li>
        <li>Salteras: 5.564 habitantes</li>
        <li>Castilleja de Guzmán: 2.833 habitantes</li>
      </ul>
      <h5>La Rinconada: 39.204 habitantes</h5>
      <h5>La Algaba: 16.503 habitantes</h5>
    </>
  },
  fuentes: {
    title: "Fuentes",
    body: <>
      <ul>
        <li><a href="https://sevillaquieremetro.org/" target="_blank" rel="noreferrer">Sevilla Quiere Metro</a></li>
        <li><a href="http://www.sevilla21.es/" target="_blank" rel="noreferrer">Sevilla21</a></li>
        <li><a href="https://sevillasemueve.org/" target="_blank" rel="noreferrer">Sevilla se Mueve</a></li>
        <li><a href="https://apimt.wordpress.com/" target="_blank" rel="noreferrer">Asociación para la Igualdad y la Mejora del Transporte</a></li>
      </ul>
    </>
  }
};

const externalTabs = [
  {
    label: "YouTube",
    title: "Vídeo sobre el Metro de Sevilla",
    href: "https://www.youtube.com/watch?v=xx5t_-hmbQg",
    icon: "▶"
  },
  {
    label: "Wikipedia",
    title: "Metro de Sevilla en Wikipedia",
    href: "https://es.wikipedia.org/wiki/Metro_de_Sevilla",
    icon: "W"
  }
];

export default function Sidebar({ active, setActive, open, setOpen }) {
  const pane = panes[active] || panes.inicio;

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : "sidebar-collapsed"}`}>
      <nav className="sidebar-tabs" aria-label="Información del mapa">
        <button className={active === "inicio" ? "active" : ""} title="Información" aria-label="Información"
          onClick={() => { setActive("inicio"); setOpen(true); }}>ⓘ</button>
        <button className={active === "planos" ? "active" : ""} title="Planos" aria-label="Planos"
          onClick={() => { setActive("planos"); setOpen(true); }}>▧</button>
        <button className={active === "poblacion" ? "active" : ""} title="Población" aria-label="Población"
          onClick={() => { setActive("poblacion"); setOpen(true); }}>♟</button>
        <button className={active === "fuentes" ? "active" : ""} title="Fuentes" aria-label="Fuentes"
          onClick={() => { setActive("fuentes"); setOpen(true); }}>↗</button>
        {externalTabs.map(tab => (
          <a key={tab.label} href={tab.href} title={tab.title} aria-label={tab.title}
            target="_blank" rel="noreferrer">{tab.icon}</a>
        ))}
      </nav>

      {open && (
        <section className="sidebar-content">
          <header className="sidebar-header">
            <h2>{pane.title}</h2>
            <button onClick={() => setOpen(false)} aria-label="Cerrar panel">‹</button>
          </header>
          <div className="sidebar-body">{pane.body}</div>
        </section>
      )}
    </aside>
  );
}
