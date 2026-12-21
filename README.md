# Metro Sevilla — React + Vite + Leaflet + Neon

Migración del mapa original a React. Las capas geográficas se consultan desde PostgreSQL/PostGIS en Neon mediante funciones API de Vercel; no se cargan los GeoJSON locales.

## Requisitos
- Node.js 20 o superior
- Proyecto Neon con PostGIS habilitado
- Cuenta de Vercel y repositorio GitHub

## Tablas esperadas
Las tres tablas deben estar en el esquema `public`:
- `estaciones` (geometría `geom`, tipo POINT, SRID 4326)
- `lineas` (geometría `geom`, tipo MULTILINESTRING, SRID 4326)
- `distritos` (geometría `geom`, tipo MULTIPOLYGON, SRID 4326)

Cada tabla debe tener una columna `id`. La API devuelve las geometrías como GeoJSON y conserva el resto de columnas como propiedades.

## Instalación local
1. Instalar Node.js 20+.
2. Abrir una terminal en la carpeta del proyecto.
3. Ejecutar `npm install`.
4. Crear `.env` a partir de `.env.example` y poner la cadena pooled de Neon en `DATABASE_URL`.
5. Para probar API y React conjuntamente, instalar Vercel CLI (`npm i -g vercel`) y ejecutar `vercel dev`.
6. Abrir la URL local que indique Vercel CLI.

> `npm run dev` inicia Vite, pero no ejecuta las funciones de `/api`. Para probar la conexión real a Neon, usar `vercel dev`.

## Compilar
`npm run build`

## Publicar en Vercel
1. Subir este proyecto a GitHub.
2. En Vercel, importar el repositorio.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. En Settings → Environment Variables, crear `DATABASE_URL` con la cadena de conexión pooled de Neon.
5. Redeploy.

## Seguridad
- No guardar `.env` en GitHub.
- No poner la cadena de conexión de Neon en archivos de `src/` ni en variables `VITE_*`.
- La conexión a Neon se realiza exclusivamente desde las funciones de servidor de `api/`.

## Notas de la migración
- El mapa usa Leaflet con OpenStreetMap como fondo inicial y CartoDB oscuro como fondo alternativo.
- Se mantienen los grupos de capas de Metro, Metrocentro, tranvías, Cercanías, distritos y estaciones.
- El selector de estaciones se construye a partir de los valores reales de `estaciones.linea`, por lo que utiliza el nombre corregido `Linea 4 de Metro`.
- Las imágenes de los planos se conservan en `public/images/`.
