import pg from "pg";

const { Pool } = pg;

let pool;
export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Falta configurar DATABASE_URL en las variables de entorno.");
  }
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000
    });
  }
  return pool;
}

export async function geoJsonHandler(req, res, table) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Método no permitido" });

  try {
    const pool = getPool();
    // Los nombres de tabla proceden exclusivamente de los endpoints internos.
    const result = await pool.query(`
      SELECT jsonb_build_object(
        'type', 'FeatureCollection',
        'name', $1::text,
        'features', COALESCE(
          jsonb_agg(
            jsonb_build_object(
              'type', 'Feature',
              'geometry', ST_AsGeoJSON(t.geom)::jsonb,
              'properties', to_jsonb(t) - 'geom'
            ) ORDER BY t.id
          ), '[]'::jsonb
        )
      ) AS geojson
      FROM ${table} AS t
      WHERE t.geom IS NOT NULL
    `, [table]);
    return res.status(200).json(result.rows[0].geojson);
  } catch (error) {
    console.error(`Error consultando ${table}:`, error);
    return res.status(500).json({
      error: "No se pudieron cargar los datos geográficos.",
      detail: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
}