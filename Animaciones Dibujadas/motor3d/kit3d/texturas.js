// Texturas dibujadas con canvas (sin archivos): pasto, adoquín, ladrillo, tejas, fachadas con ventanas, letreros y las
// caras de los personajes. Todas se guardan: la misma petición devuelve la misma textura.
import * as THREE from "three";
import { azar } from "./util.js";

const cache = new Map();
export function limpiarTexturas() { for (const t of cache.values()) t.dispose(); cache.clear(); }

// dibujar(g, w, h); o: { repetir: [x, y], color: true (sRGB) | false (datos), filtro: "suave" | "pixel" }
export function tex(clave, w, h, dibujar, o = {}) {
  const k = clave + "|" + JSON.stringify(o.repetir || null);
  let t = cache.get(k);
  if (t) return t;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  dibujar(g, w, h);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = o.color === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (o.repetir) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repetir[0], o.repetir[1]); }
  if (o.filtro === "pixel") { t.magFilter = THREE.NearestFilter; }
  cache.set(k, t);
  return t;
}

// Un color con ruido: base para suelos.
function ruidoso(g, w, h, base, variacion, semilla, n = 900, tam = 6) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const r = azar(semilla);
  for (let i = 0; i < n; i++) {
    const v = (r() - 0.5) * variacion;
    g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    const s = tam * (0.5 + r());
    g.fillRect(r() * w, r() * h, s, s);
  }
}
export const texCesped = (repetir = [20, 20], color = "#6abf4b") => tex("cesped" + color, 256, 256, (g, w, h) => {
  ruidoso(g, w, h, color, 0.16, 3, 1400, 5);
  const r = azar(9); g.strokeStyle = "rgba(30,80,20,0.18)"; g.lineWidth = 2;
  for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - 6 - r() * 6); g.stroke(); }
}, { repetir });
export const texTierra = (repetir = [10, 10], color = "#a8835a") => tex("tierra" + color, 256, 256, (g, w, h) => ruidoso(g, w, h, color, 0.18, 5, 1600, 4), { repetir });
export const texArena = (repetir = [10, 10]) => tex("arena", 256, 256, (g, w, h) => ruidoso(g, w, h, "#e6d3a3", 0.1, 6, 2000, 3), { repetir });
export const texAsfalto = (repetir = [4, 4]) => tex("asfalto", 256, 256, (g, w, h) => ruidoso(g, w, h, "#3b3e45", 0.12, 7, 2600, 3), { repetir });
export const texAdoquin = (repetir = [10, 10], colores = ["#b7aea3", "#a59c91", "#c4bcb1", "#9d958b"]) => tex("adoquin" + colores.join(), 256, 256, (g, w, h) => {
  g.fillStyle = "#6e675f"; g.fillRect(0, 0, w, h);
  const r = azar(11), s = 32;
  for (let y = 0; y < h; y += s) for (let x = -(y / s % 2) * s / 2; x < w; x += s) {
    g.fillStyle = colores[Math.floor(r() * colores.length)];
    g.beginPath(); g.roundRect(x + 2, y + 2, s - 4, s - 4, 6); g.fill();
    g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(x + 4, y + 4, s - 10, 4);
  }
}, { repetir });
export const texBaldosa = (repetir = [8, 8], a = "#e9e4da", b = "#d6cfc2") => tex("baldosa" + a + b, 256, 256, (g, w, h) => {
  const s = 64; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) { g.fillStyle = ((x + y) / s) % 2 ? a : b; g.fillRect(x, y, s, s); }
  g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 2; for (let i = 0; i <= w; i += s) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
}, { repetir });
export const texMadera = (repetir = [2, 2], color = "#a66f43") => tex("madera" + color, 256, 256, (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  const r = azar(13);
  for (let y = 0; y < h; y += 32) { g.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.08})`; g.fillRect(0, y, w, 2); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(60,30,10,${0.06 + r() * 0.06})`; g.fillRect(r() * w, y + 4 + r() * 24, 30 + r() * 60, 2); } }
}, { repetir });
export const texLadrillo = (repetir = [4, 4], color = "#b5523b") => tex("ladrillo" + color, 256, 256, (g, w, h) => {
  g.fillStyle = "#d9d0c4"; g.fillRect(0, 0, w, h);
  const r = azar(17), bw = 64, bh = 28;
  for (let y = 0, f = 0; y < h; y += bh, f++) for (let x = -(f % 2) * bw / 2; x < w; x += bw) {
    const v = (r() - 0.5) * 0.18; g.fillStyle = color; g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
    g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
  }
}, { repetir });
export const texPiedra = (repetir = [4, 4], color = "#a8a29a") => tex("piedra" + color, 256, 256, (g, w, h) => {
  g.fillStyle = "#6f6a63"; g.fillRect(0, 0, w, h);
  const r = azar(19);
  for (let y = 0, f = 0; y < h; y += 42, f++) for (let x = -(f % 2) * 40; x < w; x += 80) {
    const v = (r() - 0.5) * 0.2; g.fillStyle = color; g.beginPath(); g.roundRect(x + 3, y + 3, 74, 36, 8); g.fill();
    g.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; g.fill();
  }
}, { repetir });
export const texTejas = (repetir = [4, 4], color = "#c2452d") => tex("tejas" + color, 256, 256, (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  for (let y = 0, f = 0; y < h; y += 32, f++) for (let x = -(f % 2) * 16; x < w; x += 32) {
    const gr = g.createLinearGradient(0, y, 0, y + 32); gr.addColorStop(0, "rgba(255,255,255,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0.28)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 32, y); g.lineTo(x + 32, y + 26); g.quadraticCurveTo(x + 16, y + 34, x, y + 26); g.closePath(); g.fill();
  }
}, { repetir });
export const texAgua = (repetir = [3, 3]) => tex("agua", 256, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#4fb6e8"); gr.addColorStop(1, "#2f8fcf"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const r = azar(23); g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3;
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, l = 10 + r() * 26; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); }
}, { repetir });

// Fachada de edificio: ventanas en rejilla. Devuelve { mapa, emite } (emite: las ventanas encendidas, para la noche).
export function texFachada({ color = "#d9c7a3", marco = "#ffffff", vidrio = "#7fb6dc", columnas = 4, filas = 6, encendidas = 0.4, semilla = 1, luz = "#ffd98a", balcones = false } = {}) {
  const k = JSON.stringify(["fachada", color, marco, vidrio, columnas, filas, encendidas, semilla, luz, balcones]);
  const W = 64 * columnas, H = 64 * filas;
  const dib = (g, emite) => {
    g.fillStyle = emite ? "#000" : color; g.fillRect(0, 0, W, H);
    const r = azar(semilla);
    for (let f = 0; f < filas; f++) for (let c = 0; c < columnas; c++) {
      const x = c * 64 + 14, y = f * 64 + 12, on = r() < encendidas;
      if (!emite) { g.fillStyle = marco; g.fillRect(x - 4, y - 4, 44, 48); g.fillStyle = vidrio; g.fillRect(x, y, 36, 40); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x + 3, y + 3, 8, 34); g.fillStyle = marco; g.fillRect(x + 16, y, 4, 40); if (balcones) { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x - 6, y + 40, 48, 6); } }
      else if (on) { g.fillStyle = luz; g.fillRect(x, y, 36, 40); }
    }
  };
  const mapa = tex(k, W, H, (g) => dib(g, false));
  const emite = tex(k + "e", W, H, (g) => dib(g, true));
  return { mapa, emite };
}

// Un letrero con texto (tiendas, carteles, pantallas).
export function texLetrero(texto, { fondo = "#2b2f3a", tinta = "#ffffff", borde = null, ancho = 512, alto = 128, fuente = "bold", tam = 0.62 } = {}) {
  return tex(JSON.stringify(["letrero", texto, fondo, tinta, borde, ancho, alto, fuente, tam]), ancho, alto, (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    if (borde) { g.strokeStyle = borde; g.lineWidth = h * 0.08; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h * 0.08 > 0 ? h - h * 0.08 : h); }
    const lineas = String(texto).split("\n");
    let s = h * tam / lineas.length;
    g.fillStyle = tinta; g.textAlign = "center"; g.textBaseline = "middle";
    do { g.font = `${fuente} ${s}px "Segoe UI", Arial, sans-serif`; s *= 0.94; } while (Math.max(...lineas.map((l) => g.measureText(l).width)) > w * 0.9 && s > 6);
    lineas.forEach((l, i) => g.fillText(l, w / 2, h * (i + 0.5) / lineas.length));
  });
}

// ── Caras de los personajes (estilo Roblox clásico) ───────────────────────────────────────────────────
export const EXPRESIONES = ["normal", "feliz", "sonrisa", "risa", "susto", "miedo", "triste", "llora", "preocupada", "decidido", "enojado",
  "sorpresa", "dormido", "grita", "guino", "sospecha", "pensando", "aburrido", "enamorado", "malvado"];
// o: { parpadeo (0 cerrado – 1 abierto), mira: [x, y] (-1..1), boca (0-1: habla), ojos ("#111"), rojos (ojos rojos que brillan), mejillas }
export function texCara(expr = "normal", o = {}) {
  const pa = Math.round((o.parpadeo ?? 1) * 4) / 4, bo = Math.round((o.boca ?? 0) * 4) / 4;
  const mx = Math.round((o.mira?.[0] ?? 0) * 4) / 4, my = Math.round((o.mira?.[1] ?? 0) * 4) / 4;
  const k = JSON.stringify(["cara", expr, pa, bo, mx, my, o.ojos, o.rojos, o.mejillas, o.lentes]);
  return tex(k, 256, 256, (g) => dibujarCara(g, expr, { ...o, parpadeo: pa, boca: bo, mira: [mx, my] }));
}
function dibujarCara(g, expr, o) {
  g.clearRect(0, 0, 256, 256);
  g.setTransform(1.18, 0, 0, 1.18, 128 * (1 - 1.18), 128 * (1 - 1.18) + 6); // rasgos un poco más grandes, como en Roblox
  const tinta = o.ojos || "#16130f", ex = 128, ey = 112, sep = 46;
  const ojoAlto = { susto: 30, miedo: 28, sorpresa: 32, grita: 26, dormido: 0, enojado: 18, sospecha: 12, aburrido: 12, malvado: 16, decidido: 20, feliz: 0, risa: 0, guino: 22 }[expr] ?? 24;
  const abierto = o.parpadeo ?? 1;
  const mira = o.mira || [0, 0];
  // ojos
  for (const s of [-1, 1]) {
    const x = ex + s * sep, y = ey;
    const cerrado = abierto < 0.3 || expr === "dormido" || ((expr === "feliz" || expr === "risa" || expr === "enamorado") && true) || (expr === "guino" && s === 1);
    g.fillStyle = tinta; g.strokeStyle = tinta; g.lineCap = "round";
    if (expr === "enamorado") { g.fillStyle = "#e8344a"; g.beginPath(); g.moveTo(x, y + 12); g.bezierCurveTo(x - 26, y - 6, x - 12, y - 24, x, y - 10); g.bezierCurveTo(x + 12, y - 24, x + 26, y - 6, x, y + 12); g.fill(); continue; }
    if (cerrado) {
      g.lineWidth = 8; g.beginPath();
      if (expr === "feliz" || expr === "risa") g.arc(x, y + 8, 16, Math.PI * 1.15, Math.PI * 1.85);
      else { g.moveTo(x - 16, y + 4); g.quadraticCurveTo(x, y + 12, x + 16, y + 4); }
      g.stroke(); continue;
    }
    const h = ojoAlto * Math.max(0.15, abierto), w = expr === "susto" || expr === "sorpresa" ? 18 : 15;
    if (o.rojos) {
      const gr = g.createRadialGradient(x, y, 2, x, y, 34); gr.addColorStop(0, "rgba(255,240,230,1)"); gr.addColorStop(0.3, "rgba(255,40,20,1)"); gr.addColorStop(1, "rgba(255,0,0,0)");
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 34, 34, 0, 0, 7); g.fill();
      g.fillStyle = "#ff2a14"; g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill();
      continue;
    }
    g.beginPath(); g.ellipse(x + mira[0] * 4, y - mira[1] * 4, w, h, 0, 0, 7); g.fill();
    if (expr === "susto" || expr === "miedo") { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x + mira[0] * 4, y - mira[1] * 4, w * 0.55, h * 0.6, 0, 0, 7); g.fill(); g.fillStyle = tinta; g.beginPath(); g.arc(x + mira[0] * 6, y - mira[1] * 6, 5, 0, 7); g.fill(); }
    else { g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x + mira[0] * 4 + 5, y - mira[1] * 4 - h * 0.4, 5, 0, 7); g.fill(); }
    if (expr === "sospecha" || expr === "aburrido") { g.fillStyle = o.piel || "rgba(0,0,0,0)"; }
  }
  // cejas
  const ceja = { enojado: [0.45, 10], decidido: [0.3, 6], malvado: [0.5, 8], triste: [-0.4, 0], llora: [-0.45, 0], preocupada: [-0.35, -2], miedo: [-0.3, -10], susto: [0, -14], sorpresa: [0, -16], grita: [0.35, 4], sospecha: [0.2, 4], pensando: [-0.2, -6] }[expr];
  if (ceja) {
    g.strokeStyle = tinta; g.lineWidth = 9; g.lineCap = "round";
    for (const s of [-1, 1]) {
      const a = -ceja[0] * s, x = ex + s * sep, y = ey - 38 - ceja[1];
      const lado = expr === "pensando" && s === 1 ? -10 : 0;
      g.beginPath(); g.moveTo(x - 18, y - a * 18 + lado); g.lineTo(x + 18, y + a * 18 + lado); g.stroke();
    }
  }
  // lágrimas
  if (expr === "llora") { g.fillStyle = "#6cc6ff"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(ex + s * sep, ey + 22); g.quadraticCurveTo(ex + s * sep - 10, ey + 52, ex + s * sep, ey + 60); g.quadraticCurveTo(ex + s * sep + 10, ey + 52, ex + s * sep, ey + 22); g.fill(); } }
  // mejillas
  if (o.mejillas !== false) { g.fillStyle = "rgba(240,110,110,0.28)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(ex + s * 70, ey + 40, 16, 10, 0, 0, 7); g.fill(); } }
  // boca
  const by = 186, habla = o.boca || 0;
  g.strokeStyle = tinta; g.fillStyle = tinta; g.lineWidth = 8; g.lineCap = "round"; g.lineJoin = "round";
  const bocaAbierta = (w, h) => { g.fillStyle = "#3a1414"; g.beginPath(); g.ellipse(ex, by, w, h, 0, 0, 7); g.fill(); g.fillStyle = "#e05a5a"; g.beginPath(); g.ellipse(ex, by + h * 0.45, w * 0.6, h * 0.4, 0, 0, Math.PI); g.fill(); g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.ellipse(ex, by, w, h, 0, 0, 7); g.stroke(); };
  if (habla > 0.05 && !["grita", "susto", "sorpresa", "risa"].includes(expr)) { bocaAbierta(14 + 6 * habla, 4 + 16 * habla); return; }
  g.beginPath();
  switch (expr) {
    case "feliz": case "enamorado": g.arc(ex, by - 22, 34, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); break;
    case "sonrisa": case "risa": g.fillStyle = "#3a1414"; g.moveTo(ex - 38, by - 12); g.quadraticCurveTo(ex, by + 44, ex + 38, by - 12); g.closePath(); g.fill(); g.fillStyle = "#fff"; g.fillRect(ex - 26, by - 10, 52, 9); g.strokeStyle = tinta; g.stroke(); break;
    case "normal": case "decidido": case "pensando": g.arc(ex, by - 30, 30, Math.PI * 0.3, Math.PI * 0.7); g.stroke(); break;
    case "triste": case "llora": case "preocupada": g.arc(ex, by + 22, 26, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); break;
    case "enojado": g.moveTo(ex - 22, by + 4); g.lineTo(ex + 22, by + 4); g.stroke(); break;
    case "malvado": g.moveTo(ex - 30, by - 6); g.quadraticCurveTo(ex, by + 18, ex + 34, by - 14); g.stroke(); break;
    case "susto": case "sorpresa": bocaAbierta(14, 18); break;
    case "grita": bocaAbierta(26, 26); break;
    case "miedo": g.moveTo(ex - 24, by + 4); for (let i = 0; i <= 6; i++) g.lineTo(ex - 24 + i * 8, by + 4 + (i % 2 ? -6 : 6)); g.stroke(); break;
    case "dormido": g.arc(ex, by, 8, 0, 7); g.stroke(); break;
    case "guino": g.arc(ex + 6, by - 26, 30, Math.PI * 0.25, Math.PI * 0.75); g.stroke(); break;
    case "sospecha": g.moveTo(ex - 18, by + 2); g.lineTo(ex + 20, by - 4); g.stroke(); break;
    case "aburrido": g.moveTo(ex - 18, by); g.lineTo(ex + 18, by); g.stroke(); break;
    default: g.arc(ex, by - 30, 30, Math.PI * 0.3, Math.PI * 0.7); g.stroke();
  }
}
