
import http from "node:http";
import pg from "pg";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("ERROR: No se ha encontrado DATABASE_URL en .env");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 5
});

const tables = {
  "/api/estaciones": "estaciones",
  "/api/lineas": "lineas",
  "/api/distritos": "distritos"
};

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const pathname = new URL(req.url, "http://localhost").pathname;
  const table = tables[pathname];

  if (req.method !== "GET" || !table) {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Endpoint no encontrado" }));
    return;
  }

  try {
    const result = await pool.query(`
  SELECT jsonb_build_object(
    'type', 'FeatureCollection',
    'name', '${table}',
    'features',
    COALESCE(
      jsonb_agg(
        jsonb_build_object(
          'type', 'Feature',
          'geometry', ST_AsGeoJSON(t.geom)::jsonb,
          'properties', to_jsonb(t)
        ) ORDER BY t.id
      ),
      '[]'::jsonb
    )
  ) AS geojson
  FROM ${table} AS t
  WHERE t.geom IS NOT NULL
`);

    res.writeHead(200);
    res.end(JSON.stringify(result.rows[0].geojson));

  } catch (error) {
    console.error(`Error consultando ${table}:`, error);

    res.writeHead(500);
    res.end(JSON.stringify({
      error: "Error consultando la base de datos",
      detail: error.message
    }));
  }
});

server.listen(3001, () => {
  console.log("API local disponible en http://localhost:3001");
});
