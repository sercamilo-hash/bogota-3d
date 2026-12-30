// BAUPLAN · Cloudflare Worker — Proxy + Caché Edge para Bases Oficiales de Bogotá
// Sirve /api/obras-oficiales (IDECA Obras Públicas ArcGIS REST + OpenStreetMap Overpass)
// y delega todos los demás recursos al bundle estático 3D (env.ASSETS).

const CACHE_TTL_SEC = 21600; // 6 horas de caché en edge

function centroideGeoJSON(geom) {
  if (!geom || !geom.coordinates) return null;
  const pts = [];
  const walk = (c) => {
    if (typeof c[0] === 'number' && typeof c[1] === 'number') pts.push(c);
    else if (Array.isArray(c)) for (const x of c) walk(x);
  };
  walk(geom.coordinates);
  if (!pts.length) return null;
  let slon = 0, slat = 0;
  for (const [lon, lat] of pts) { slon += lon; slat += lat; }
  return [slon / pts.length, slat / pts.length];
}

async function fetchTimeout(url, opts = {}, ms = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function consultarIdecaObras() {
  // Servicio oficial ArcGIS REST de Catastro Bogotá / IDECA: Obras Públicas Distritales
  const url = 'https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/gestionpublica/obraspublicas/MapServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson&resultRecordCount=150';
  const res = await fetchTimeout(url, {
    headers: { 'User-Agent': 'BAUPLAN-DigitalTwin/1.0', 'Accept': 'application/json' }
  }, 9500);
  if (!res.ok) throw new Error(`IDECA HTTP ${res.status}`);
  const gj = await res.json();
  const feats = Array.isArray(gj.features) ? gj.features : [];
  const proyectos = [];

  for (let i = 0; i < feats.length; i++) {
    const f = feats[i];
    const c = centroideGeoJSON(f.geometry);
    if (!c) continue;
    const [lon, lat] = c;
    if (lat < 4.35 || lat > 4.92 || lon < -74.32 || lon > -73.92) continue;
    const p = f.properties || {};
    const nombre = p.NOMBRE || p.NOM_OBRA || p.DESCRIPCION || p.OBJETO || p.PROYECTO || p.NOMBRE_PROYECTO || `Obra Distrital #${p.OBJECTID || i + 1}`;
    const entidad = p.ENTIDAD || p.RESPONSABLE || p.SECTOR || p.LOCALIDAD || 'IDECA · Obras Públicas';
    const avance = p.AVANCE ?? p.PORCENTAJE_AVANCE ?? p.PORC_AVANCE;
    const estado = avance != null ? `Avance: ${avance}%` : (p.ESTADO || p.FASE || 'Obra Pública Oficial');
    proyectos.push({
      id: `ideca-${p.OBJECTID || i}`,
      fuente: 'IDECA / Catastro Bogotá',
      nombre: String(nombre).slice(0, 72),
      entidad: String(entidad).slice(0, 56),
      estado: String(estado).slice(0, 44),
      lat,
      lon
    });
  }
  return proyectos;
}

async function consultarOsmConstruccion() {
  // Consulta en vivo de edificios y lotes en construcción en Bogotá vía Overpass API
  const query = `[out:json][timeout:8];(way["building"="construction"](4.48,-74.22,4.82,-74.00);way["landuse"="construction"](4.48,-74.22,4.82,-74.00););out center 120;`;
  const res = await fetchTimeout('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'BAUPLAN-DigitalTwin/1.0' },
    body: 'data=' + encodeURIComponent(query)
  }, 9000);
  if (!res.ok) throw new Error(`Overpass HTTP ${res.status}`);
  const data = await res.json();
  const els = Array.isArray(data.elements) ? data.elements : [];
  const proyectos = [];

  for (const el of els) {
    const lat = el.center?.lat ?? el.lat;
    const lon = el.center?.lon ?? el.lon;
    if (typeof lat !== 'number' || typeof lon !== 'number') continue;
    const t = el.tags || {};
    const nombre = t.name || (t.construction ? `Construcción: ${t.construction}` : 'Proyecto en Construcción (OSM)');
    const entidad = t.operator || t.developer || t['addr:street'] || 'OpenStreetMap en vivo';
    proyectos.push({
      id: `osm-${el.id}`,
      fuente: 'OpenStreetMap (En vivo)',
      nombre: String(nombre).slice(0, 72),
      entidad: String(entidad).slice(0, 56),
      estado: t.construction ? `En obra (${t.construction})` : 'En construcción',
      lat,
      lon
    });
  }
  return proyectos;
}

async function manejarApiObras(request, ctx) {
  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/obras-oficiales-v1', request.url).toString(), { method: 'GET' });
  const force = new URL(request.url).searchParams.get('fresh') === '1';

  if (!force) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }

  const [rIdeca, rOsm] = await Promise.allSettled([
    consultarIdecaObras(),
    consultarOsmConstruccion()
  ]);

  const fuentes = [];
  const proyectos = [];

  if (rIdeca.status === 'fulfilled') {
    fuentes.push({ nombre: 'IDECA Obras Públicas', estado: 'ok', total: rIdeca.value.length });
    proyectos.push(...rIdeca.value);
  } else {
    fuentes.push({ nombre: 'IDECA Obras Públicas', estado: 'error', detalle: String(rIdeca.reason?.message || rIdeca.reason) });
  }

  if (rOsm.status === 'fulfilled') {
    fuentes.push({ nombre: 'OpenStreetMap (En vivo)', estado: 'ok', total: rOsm.value.length });
    proyectos.push(...rOsm.value);
  } else {
    fuentes.push({ nombre: 'OpenStreetMap (En vivo)', estado: 'error', detalle: String(rOsm.reason?.message || rOsm.reason) });
  }

  const body = JSON.stringify({
    ok: proyectos.length > 0,
    actualizadoEn: new Date().toISOString(),
    total: proyectos.length,
    fuentes,
    proyectos
  });

  const resp = new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': `public, max-age=${proyectos.length ? CACHE_TTL_SEC : 120}`
    }
  });

  if (proyectos.length > 0) {
    ctx.waitUntil(cache.put(cacheKey, resp.clone()));
  }
  return resp;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/obras-oficiales') {
      return manejarApiObras(request, ctx);
    }
    return env.ASSETS.fetch(request);
  }
};
