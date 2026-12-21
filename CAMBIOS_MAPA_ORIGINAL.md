# Adaptación visual del mapa de Sevilla

Se han adaptado los componentes React para recuperar la composición del HTML original:
- Cabecera roja con el título completo.
- Selector de líneas bajo la cabecera y alineado a la derecha.
- Barra lateral plegada inicialmente con Información, Planos, Población, Fuentes, YouTube y Wikipedia.
- Marcadores violetas de estaciones y filtro por línea.
- Capas de Metro, Metrocentro, Tranvías, Cercanías y celdas de población.
- Mapas base OpenStreetMap, MapTiler y CARTO.
- Leyenda ferroviaria y escala gráfica.
- Pie de página con autoría.

La conexión local con Neon, `dev-api.js`, `lib/db.js` y las funciones de Vercel se han conservado.
No se incluye `.env`, `node_modules` ni `.git`.
