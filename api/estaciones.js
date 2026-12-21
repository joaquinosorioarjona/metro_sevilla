import { geoJsonHandler } from "../lib/db.js";
export default function handler(req, res) {
  return geoJsonHandler(req, res, "estaciones");
}