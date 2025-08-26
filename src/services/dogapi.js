// src/services/dogapi.js
import axios from "axios";
import http from "http";
import https from "https";

/**
 * Ajustes de red:
 * - timeout: 6s
 * - keepAlive: evita problemas en Windows con muchas conexiones cortas
 * - reintentos simples con backoff (200ms, 400ms, 800ms)
 */
const httpAgent = new http.Agent({ keepAlive: true, maxSockets: 50 });
const httpsAgent = new https.Agent({ keepAlive: true, maxSockets: 50 });

const api = axios.create({
  baseURL: process.env.DOG_API_BASE || "https://api.thedogapi.com/v1",
  timeout: 6000,
  httpAgent,
  httpsAgent,
  headers: process.env.DOG_API_KEY
    ? { "x-api-key": process.env.DOG_API_KEY }
    : undefined,
});

// Retry helper
async function withRetry(fn, { retries = 3, baseDelay = 200 } = {}) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const isTimeout =
        err?.code === "ETIMEDOUT" ||
        err?.code === "ECONNRESET" ||
        err?.message?.includes("timeout");
      // solo reintenta si parece transitorio
      if (i < retries - 1 && isTimeout) {
        const delay = baseDelay * Math.pow(2, i);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      break;
    }
  }
  throw lastErr;
}

/**
 * Caché en memoria para /breeds (reduce llamadas y errores transitorios)
 * TTL por defecto: 5 minutos
 */
let breedsCache = { at: 0, data: null };
const TTL_MS = Number(process.env.DOG_API_CACHE_TTL_MS || 5 * 60 * 1000);

function withImageUrl(b) {
  const imageUrl =
    b.image?.url ||
    (b.reference_image_id
      ? `https://cdn2.thedogapi.com/images/${b.reference_image_id}.jpg`
      : "https://placehold.co/600x400?text=Dog");
  return { ...b, imageUrl };
}

export async function listBreeds() {
  const now = Date.now();
  if (breedsCache.data && now - breedsCache.at < TTL_MS) {
    return breedsCache.data;
  }
  const runner = async () => {
    const { data } = await api.get("/breeds");
    const mapped = data.map(withImageUrl);
    breedsCache = { at: Date.now(), data: mapped };
    return mapped;
  };
  return withRetry(runner);
}

export async function getBreedById(id) {
  // Usa el caché si ya está caliente
  const cached = await listBreeds().catch(() => null);
  if (cached) {
    const found = cached.find((b) => String(b.id) === String(id));
    if (found) return found;
  }
  // Fallback: una llamada directa si no estaba en caché
  const runner = async () => {
    const { data } = await api.get("/breeds");
    const found = data.find((b) => String(b.id) === String(id));
    return found ? withImageUrl(found) : null;
  };
  return withRetry(runner);
}

export async function searchBreedsByName(q) {
  if (!q?.trim()) return listBreeds();
  const runner = async () => {
    const { data } = await api.get("/breeds/search", { params: { q } });
    return data.map(withImageUrl);
  };
  return withRetry(runner);
}
