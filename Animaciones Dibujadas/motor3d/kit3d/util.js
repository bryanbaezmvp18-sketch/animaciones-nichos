// Ayudas de tiempo y azar. Todo sale de t y de semillas: nunca Math.random ni Date (el vídeo tiene que salir igual
// cada vez que se dibuja, en cualquier orden).
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const mezcla3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
// 0 antes de a, 1 después de b, lineal en medio.
export const tramo = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : clamp((t - a) / (b - a)));
export const suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
export const muySuave = (u) => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); };
export const entra = (u) => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };   // rápido y frena
export const sale = (u) => { u = clamp(u); return u * u * u; };                // lento y acelera
export const rebote = (u) => { u = clamp(u); const c = 1.70158 + 1; return 1 + c * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2); };
// Un pico en t0 que dura d (0 → 1 → 0).
export const pulso = (t, t0, d = 0.2) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u); };
// Un temblor que se apaga (para golpes): amplitud 1 en t0, ruido determinista.
export const sacudida = (t, t0, d = 0.4, f = 38) => { const u = (t - t0) / d; if (u < 0 || u > 1) return 0; return Math.sin(t * f) * Math.cos(t * f * 0.73) * (1 - u) * (1 - u); };
// Generador de números aleatorios con semilla (mulberry32).
export function azar(semilla = 1) {
  let a = (Math.floor(semilla * 9973) ^ 0x9e3779b9) >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const elige = (r, lista) => lista[Math.floor(r() * lista.length) % lista.length];
// Ruido suave 1D (para brisas, parpadeos de luz, respiración).
export function ruido(x, semilla = 0) {
  const h = (n) => { const s = Math.sin(n * 127.1 + semilla * 311.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(h(i), h(i + 1), u) * 2 - 1;
}
// Parpadeo natural: 1 = ojos abiertos, 0 = cerrados. Cada personaje con su semilla.
export function parpadeo(t, semilla = 1) {
  const periodo = 2.6 + (semilla % 7) * 0.37, fase = (semilla * 0.731) % periodo;
  const u = ((t + fase) % periodo) / periodo;
  const d = 0.11 / periodo;
  return u < d ? Math.abs(u / d * 2 - 1) : 1;
}
// Interpola en una lista de claves [[t, valor], ...] (valor: número, [x,y,z] u objeto de números/arrays).
export function claves(lista, t, curva = suave) {
  if (t <= lista[0][0]) return lista[0][1];
  for (let i = 0; i + 1 < lista.length; i++) {
    const [ta, a] = lista[i], [tb, b] = lista[i + 1];
    if (t <= tb) return mezclaValor(a, b, curva(tramo(t, ta, tb)));
  }
  return lista[lista.length - 1][1];
}
export function mezclaValor(a, b, u) {
  if (typeof a === "number") return lerp(a, b, u);
  if (Array.isArray(a)) return a.map((x, i) => mezclaValor(x, b[i], u));
  if (a && typeof a === "object") { const o = {}; for (const k in a) o[k] = k in b ? mezclaValor(a[k], b[k], u) : a[k]; return o; }
  return u < 0.5 ? a : b;
}
// Una posición a lo largo de una línea quebrada [[x,y,z], ...] según la distancia recorrida; devuelve { pos, rumbo }.
export function recorrido(puntos, distancia, { vuelta = false } = {}) {
  const segs = []; let total = 0;
  const n = vuelta ? puntos.length : puntos.length - 1;
  for (let i = 0; i < n; i++) { const a = puntos[i], b = puntos[(i + 1) % puntos.length]; const L = Math.hypot(b[0] - a[0], b[2] - a[2]); segs.push({ a, b, L }); total += L; }
  let d = vuelta ? ((distancia % total) + total) % total : clamp(distancia, 0, total);
  for (const s of segs) {
    if (d <= s.L || s === segs[segs.length - 1]) {
      const u = s.L ? clamp(d / s.L) : 0;
      return { pos: [lerp(s.a[0], s.b[0], u), lerp(s.a[1] ?? 0, s.b[1] ?? 0, u), lerp(s.a[2], s.b[2], u)], rumbo: Math.atan2(s.b[0] - s.a[0], s.b[2] - s.a[2]), total };
    }
    d -= s.L;
  }
  return { pos: puntos[0], rumbo: 0, total };
}
