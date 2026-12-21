async function loadGeoJson(endpoint) {
  const response = await fetch(`/api/${endpoint}`);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Error ${response.status} cargando ${endpoint}: ${message}`);
  }
  return response.json();
}

export function loadMetroData() {
  return Promise.all([
    loadGeoJson("estaciones"),
    loadGeoJson("lineas"),
    loadGeoJson("distritos")
  ]).then(([estaciones, lineas, distritos]) => ({
    estaciones, lineas, distritos
  }));
}