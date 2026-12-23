// Las capas 2D que van encima del 3D (lienzo de 1080×1920): carteles, mensajes de juego, la pausa, ondas, píxeles.
// Los subtítulos van al centro (y ≈ 860–1060): las capas van arriba o abajo para no taparlos.
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const tramo = (t, a, b) => cl((t - a) / (b - a));
export const suave = (u) => u * u * (3 - 2 * u);
export const rebote = (u) => { u = cl(u); const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

function caja(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function texto(g, s, x, y, tam, color = "#fff", peso = 800, borde = 0, colBorde = "#000") {
  g.font = `${peso} ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  if (borde) { g.lineJoin = "round"; g.lineWidth = borde; g.strokeStyle = colBorde; g.strokeText(s, x, y); }
  g.fillStyle = color; g.fillText(s, x, y);
}

// Anillo que señala algo (por ejemplo el botón): aparece en t0 y late.
export function senala(g, t, t0, x, y, r = 90, color = "#ffe14a") {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  const late = 1 + 0.08 * Math.sin((t - t0) * 9);
  g.save(); g.globalAlpha = u; g.strokeStyle = color; g.lineWidth = 12; g.shadowColor = color; g.shadowBlur = 30;
  g.beginPath(); g.arc(x, y, r * rebote(u) * late, 0, Math.PI * 2); g.stroke();
  // flecha desde arriba
  const fy = y - r - 40 - 14 * Math.sin((t - t0) * 7);
  g.fillStyle = color; g.beginPath(); g.moveTo(x, fy); g.lineTo(x - 38, fy - 60); g.lineTo(x + 38, fy - 60); g.closePath(); g.fill();
  g.restore();
}

// El cartel oficial del gobierno: «PROHIBIDO PRESIONAR», con el botón tachado y el sello que cae en tSello.
export function cartelGobierno(g, t, t0, tSello, tTacha) {
  const u = suave(tramo(t, t0, t0 + 0.35)); if (u <= 0) return;
  const W = 800, H = 1020, x = 540 - W / 2, y = 150 + (1 - u) * 1700;
  g.save(); g.translate(540, y + H / 2); g.rotate(-0.025 * (1 - u) + 0.012 * Math.sin(t * 1.3)); g.translate(-540, -(y + H / 2));
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  caja(g, x, y, W, H, 26); g.fillStyle = "#fff8e8"; g.fill(); g.shadowColor = "transparent";
  caja(g, x + 22, y + 22, W - 44, H - 44, 18); g.lineWidth = 10; g.strokeStyle = "#c0262b"; g.stroke();
  // cabecera
  caja(g, x + 22, y + 22, W - 44, 150, [18, 18, 0, 0]); g.fillStyle = "#c0262b"; g.fill();
  texto(g, "GOBIERNO CENTRAL", 540, y + 78, 48, "#fff", 800);
  texto(g, "AVISO OFICIAL N.º 1", 540, y + 132, 34, "#ffd6d6", 700);
  // el botón tachado
  const cy = y + 410;
  g.fillStyle = "#f2c9a0"; caja(g, 540 - 240, cy - 85, 480, 170, 80); g.fill();
  g.fillStyle = "#2a2d33"; g.beginPath(); g.arc(540, cy, 92, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(540, cy - 6, 70, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(515, cy - 30, 26, 14, -0.5, 0, Math.PI * 2); g.fill();
  const ut = suave(tramo(t, tTacha, tTacha + 0.25));
  if (ut > 0) { g.strokeStyle = "#c0262b"; g.lineWidth = 34; g.lineCap = "round"; g.beginPath(); g.arc(540, cy, 210, 0, Math.PI * 2 * ut); g.stroke();
    g.beginPath(); const a = 210 * 0.707; g.moveTo(540 - a, cy - a); g.lineTo(540 - a + 2 * a * ut, cy - a + 2 * a * ut); g.stroke(); }
  texto(g, "PROHIBIDO", 540, y + 720, 118, "#c0262b", 800);
  texto(g, "PRESIONAR", 540, y + 835, 96, "#1d1f26", 800);
  texto(g, "bajo cualquier circunstancia", 540, y + 925, 40, "#5a5f6a", 700);
  // el sello
  const us = tramo(t, tSello, tSello + 0.18);
  if (us > 0) {
    const s = 1 + 1.4 * (1 - us);
    g.save(); g.translate(x + W - 190, y + 270); g.rotate(-0.28); g.scale(s, s); g.globalAlpha = Math.min(1, us * 1.5);
    g.strokeStyle = "#1f3f7a"; g.lineWidth = 10; caja(g, -150, -62, 300, 124, 16); g.stroke();
    texto(g, "OFICIAL", 0, 4, 66, "#1f3f7a", 800); g.restore();
  }
  g.restore();
}

// Destello blanco en todo el cuadro (t0, cuánto dura).
export function destello(g, t, t0, d = 0.35, color = "255,255,255") {
  const u = tramo(t, t0, t0 + d); if (u <= 0 || u >= 1) return;
  g.fillStyle = `rgba(${color},${(1 - u) * 0.9})`; g.fillRect(0, 0, 1080, 1920);
}

// Onda que sale de un punto.
export function onda(g, t, t0, x, y, color = "255,80,80") {
  for (let i = 0; i < 3; i++) {
    const u = tramo(t, t0 + i * 0.12, t0 + i * 0.12 + 0.9); if (u <= 0 || u >= 1) continue;
    g.strokeStyle = `rgba(${color},${1 - u})`; g.lineWidth = 26 * (1 - u) + 4;
    g.beginPath(); g.arc(x, y, 60 + 1100 * suave(u), 0, Math.PI * 2); g.stroke();
  }
}

// El icono de pausa (el mundo se congeló) y un tinte frío.
export function pausa(g, t, t0) {
  const u = tramo(t, t0, t0 + 0.25); if (u <= 0) return;
  g.fillStyle = `rgba(150,210,255,${0.12 * u})`; g.fillRect(0, 0, 1080, 1920);
  const s = rebote(u), a = Math.max(0, 1 - tramo(t, t0 + 0.9, t0 + 1.3)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.translate(540, 470); g.scale(s, s);
  g.fillStyle = "rgba(10,20,40,0.55)"; g.beginPath(); g.arc(0, 0, 150, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; caja(g, -62, -70, 42, 140, 10); g.fill(); caja(g, 20, -70, 42, 140, 10); g.fill();
  g.restore();
}

// Un marco de «grabando» de juego: esquinas y un rótulo pequeño arriba (todo congelado).
export function rotulo(g, t, t0, s, color = "#5fd0ff") {
  const u = tramo(t, t0, t0 + 0.25); if (u <= 0) return;
  g.save(); g.globalAlpha = u;
  g.font = "800 44px Figtree"; const w = g.measureText(s).width + 70;
  caja(g, 540 - w / 2, 150, w, 84, 42); g.fillStyle = "rgba(10,20,40,0.6)"; g.fill();
  g.lineWidth = 5; g.strokeStyle = color; g.stroke(); texto(g, s, 540, 194, 44, color, 800);
  g.restore();
}

// El retrato del presidente (cuadro dorado) en (x, y, w); el bigote se dibuja entre tb0 y tb1.
export function presidente(g, t, x, y, w, tb0, tb1) {
  const h = w * 1.25;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.3)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  g.fillStyle = "#d4a017"; caja(g, x - 22, y - 22, w + 44, h + 44, 14); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#b5852a"; caja(g, x - 8, y - 8, w + 16, h + 16, 8); g.fill();
  const fondo = g.createLinearGradient(0, y, 0, y + h); fondo.addColorStop(0, "#8fc4ef"); fondo.addColorStop(1, "#4e86c8");
  g.fillStyle = fondo; g.fillRect(x, y, w, h);
  // traje y corbata
  g.fillStyle = "#1d1f26"; caja(g, x + w * 0.12, y + h * 0.62, w * 0.76, h * 0.42, 30); g.fill();
  g.fillStyle = "#f4f4f4"; g.beginPath(); g.moveTo(x + w * 0.4, y + h * 0.62); g.lineTo(x + w * 0.5, y + h * 0.82); g.lineTo(x + w * 0.6, y + h * 0.62); g.fill();
  g.fillStyle = "#c0262b"; g.beginPath(); g.moveTo(x + w * 0.47, y + h * 0.64); g.lineTo(x + w * 0.53, y + h * 0.64); g.lineTo(x + w * 0.55, y + h * 0.84); g.lineTo(x + w * 0.5, y + h * 0.9); g.lineTo(x + w * 0.45, y + h * 0.84); g.fill();
  // cabeza de bloque
  const cx = x + w / 2, cy = y + h * 0.38, cw = w * 0.5;
  g.fillStyle = "#e8b88a"; caja(g, cx - cw / 2, cy - cw / 2, cw, cw, 26); g.fill();
  g.fillStyle = "#9a9a9a"; caja(g, cx - cw / 2 - 6, cy - cw / 2 - 10, cw + 12, cw * 0.28, [26, 26, 6, 6]); g.fill();
  g.fillStyle = "#1a1a1a"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * cw * 0.18, cy - cw * 0.02, 11, 15, 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = "#1a1a1a"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.arc(cx, cy + cw * 0.12, cw * 0.14, 0.2, Math.PI - 0.2); g.stroke();
  texto(g, "PRESIDENTE", cx, y + h - 34, 34, "#fff", 800, 6, "rgba(0,0,0,0.5)");
  // el bigote: dos curvas que se dibujan de a poco
  const u = tramo(t, tb0, tb1); let punta = null;
  if (u > 0) {
    g.strokeStyle = "#111"; g.lineWidth = 15; g.lineCap = "round"; g.lineJoin = "round";
    const my = cy + cw * 0.1, pts = [];
    for (let i = 0; i <= 40; i++) { const v = i / 40, s = v < 0.5 ? -1 : 1, q = v < 0.5 ? v * 2 : (v - 0.5) * 2; const a = s < 0 ? 1 - q : q;
      pts.push([cx + s * a * cw * 0.32, my - Math.sin(a * Math.PI) * cw * 0.07 + (a > 0.85 ? -(a - 0.85) * cw * 0.6 : 0)]); }
    const n = Math.max(2, Math.floor(pts.length * u));
    g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < n; i++) g.lineTo(...pts[i]); g.stroke();
    punta = pts[n - 1]; // dónde está el marcador
  }
  g.restore();
  return punta;
}

// El mensaje de juego: «TUTORIAL COMPLETADO» con estrellas y barra de experiencia.
export function tutorial(g, t, t0) {
  const u = tramo(t, t0, t0 + 0.4); if (u <= 0) return;
  const s = rebote(u);
  g.save(); g.translate(540, 360); g.scale(s, s);
  g.shadowColor = "rgba(255,200,40,0.8)"; g.shadowBlur = 50;
  caja(g, -440, -150, 880, 300, 40); const gr = g.createLinearGradient(0, -150, 0, 150); gr.addColorStop(0, "#ffe14a"); gr.addColorStop(1, "#f2a81d"); g.fillStyle = gr; g.fill();
  g.shadowColor = "transparent"; g.lineWidth = 10; g.strokeStyle = "#ffffff"; g.stroke();
  texto(g, "¡TUTORIAL", 0, -62, 92, "#ffffff", 800, 14, "#b5651d");
  texto(g, "COMPLETADO!", 0, 40, 92, "#ffffff", 800, 14, "#b5651d");
  // barra de experiencia
  const ub = suave(tramo(t, t0 + 0.4, t0 + 1.6));
  caja(g, -330, 100, 660, 34, 17); g.fillStyle = "rgba(90,50,10,0.5)"; g.fill();
  caja(g, -330, 100, Math.max(34, 660 * ub), 34, 17); g.fillStyle = "#5fe07a"; g.fill();
  texto(g, `+${Math.round(9999 * ub)} XP`, 0, 117, 26, "#ffffff", 800);
  g.restore();
  // estrellas
  for (let i = 0; i < 3; i++) {
    const ue = rebote(tramo(t, t0 + 0.3 + i * 0.15, t0 + 0.6 + i * 0.15)); if (ue <= 0) continue;
    estrella(g, 540 + (i - 1) * 190, 140 - (i === 1 ? 30 : 0), 60 * ue, (t - t0) * 0.8 + i);
  }
  // confeti
  const cols = ["#e8473b", "#f2c94c", "#4caf50", "#3f7fd6", "#f28db2", "#ffffff"];
  for (let i = 0; i < 70; i++) {
    const v = ((t - t0) * (0.5 + (i % 7) * 0.08) + i * 0.137) % 1, x = (i * 97) % 1080 + Math.sin(t * 2 + i) * 30, y = -40 + v * 1960;
    g.save(); g.translate(x, y); g.rotate(t * 4 + i); g.fillStyle = cols[i % cols.length]; g.fillRect(-9, -5, 18, 10); g.restore();
  }
}
function estrella(g, x, y, r, rot) {
  g.save(); g.translate(x, y); g.rotate(Math.sin(rot) * 0.2);
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  g.closePath(); g.fillStyle = "#ffe14a"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#ffffff"; g.stroke(); g.restore();
}

// Píxeles que salen volando de un punto (el botón que se deshace).
export function pixeles(g, t, t0, x, y, color = "#ff2a2a") {
  const u = tramo(t, t0, t0 + 0.9); if (u <= 0 || u >= 1) return;
  for (let i = 0; i < 40; i++) {
    const a = i * 2.39996, v = 120 + (i % 9) * 40, d = v * suave(u);
    g.globalAlpha = 1 - u; g.fillStyle = i % 3 ? color : "#ffffff";
    const s = 22 * (1 - u) + 6; g.fillRect(x + Math.cos(a) * d - s / 2, y + Math.sin(a) * d - s / 2 - 120 * u, s, s);
  }
  g.globalAlpha = 1;
}

// El mensaje gigante que se forma en el cielo y no se alcanza a leer: bloques de letras con fallas.
export function mensajeRoto(g, t, t0, y = 380) {
  const u = tramo(t, t0, t0 + 1.4); if (u <= 0) return;
  const filas = ["█▓ ▒█▓▒ ░▓", "▓░█ ▒▓█"], r = (n) => { const x = Math.sin(n * 91.7 + Math.floor(t * 14) * 3.1) * 43758.5; return x - Math.floor(x); };
  g.save();
  filas.forEach((f, j) => {
    const n = f.length, w = 86, x0 = 540 - (n * w) / 2;
    for (let i = 0; i < n; i++) {
      if (f[i] === " ") continue;
      const vis = u * n * 1.3 - i - j * 2; if (vis <= 0) continue;
      const dx = (r(i + j * 13) - 0.5) * 26, cx = x0 + i * w + dx, cy = y + j * 140;
      g.globalAlpha = Math.min(1, vis) * (0.6 + 0.4 * r(i * 7 + j));
      g.fillStyle = r(i * 3 + j) > 0.5 ? "#ffffff" : "#bff2ff";
      g.fillRect(cx, cy - 55, w - 18, 110);
      g.fillStyle = "rgba(255,60,80,0.6)"; g.fillRect(cx + 8, cy - 20 + r(i) * 30, w - 30, 12);
      g.fillStyle = "rgba(60,200,255,0.6)"; g.fillRect(cx - 6, cy + 10 - r(i + 5) * 30, w - 26, 10);
    }
  });
  // franjas de falla por todo el cuadro
  for (let i = 0; i < 6; i++) { const yy = (r(i * 17) * 1920) | 0; g.globalAlpha = 0.25 * u; g.fillStyle = i % 2 ? "#ff3c50" : "#3cc8ff"; g.fillRect(0, yy, 1080, 6 + r(i) * 18); }
  g.restore();
}

// «Continuará…» al final.
export function continuara(g, t, t0) {
  const u = tramo(t, t0, t0 + 0.4); if (u <= 0) return;
  g.save(); g.globalAlpha = u; texto(g, "CONTINUARÁ…", 540, 1640, 72, "#ffffff", 800, 14, "rgba(0,0,0,0.6)"); g.restore();
}

// ───────────── Parte 2 ─────────────
// El tiempo vuelve: icono de «play» que salta y se va.
export function reanuda(g, t, t0) {
  const u = tramo(t, t0, t0 + 0.25); if (u <= 0) return;
  const a = Math.max(0, 1 - tramo(t, t0 + 0.8, t0 + 1.2)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.translate(540, 470); g.scale(rebote(u), rebote(u));
  g.fillStyle = "rgba(10,20,40,0.55)"; g.beginPath(); g.arc(0, 0, 150, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(-45, -75); g.lineTo(80, 0); g.lineTo(-45, 75); g.closePath(); g.fill();
  g.restore();
}
// Un frasco de pastillas naranja que salta.
export function pastillas(g, t, t0, x = 540, y = 520) {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  const s = rebote(u);
  g.save(); g.translate(x, y + Math.sin(t * 5) * 8); g.rotate(-0.12 + Math.sin(t * 3) * 0.05); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.25)"; caja(g, -95, -125, 200, 270, 30); g.fill();
  g.fillStyle = "#f28c1e"; caja(g, -100, -110, 200, 250, 30); g.fill();
  g.fillStyle = "#ffffff"; caja(g, -115, -175, 230, 75, 18); g.fill();
  g.fillStyle = "#fff6e8"; caja(g, -80, -40, 160, 120, 14); g.fill();
  g.fillStyle = "#e8473b"; g.fillRect(-12, -20, 24, 80); g.fillRect(-40, 8, 80, 24);
  for (const [px, py, r] of [[-170, 110, 0.6], [165, 70, -0.5]]) { g.save(); g.translate(px, py); g.rotate(r); g.fillStyle = "#ffffff"; caja(g, -45, -20, 90, 40, 20); g.fill(); g.fillStyle = "#e8473b"; caja(g, 0, -20, 45, 40, [0, 20, 20, 0]); g.fill(); g.restore(); }
  g.restore();
}
// Una pantalla que escribe sola, letra por letra. lineas: [{ s, t0, color, tam }].
export function pantalla(g, t, t0, lineas, { y = 200, alto = 420, borde = "#5fd0ff", alarma = 0 } = {}) {
  const u = tramo(t, t0, t0 + 0.2); if (u <= 0) return;
  g.save(); g.globalAlpha = u;
  const x = 70, w = 940;
  g.shadowColor = borde; g.shadowBlur = 40;
  caja(g, x, y, w, alto, 28); g.fillStyle = alarma ? `rgba(60,6,10,0.88)` : "rgba(6,20,40,0.88)"; g.fill();
  g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = borde; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.04)"; for (let i = 0; i < alto; i += 8) g.fillRect(x + 6, y + i, w - 12, 3);
  let yy = y + 100;
  for (const L of lineas) {
    const n = Math.floor(Math.max(0, t - L.t0) * 28); if (t < L.t0) break;
    const s = L.s.slice(0, n), tam = L.tam ?? 58;
    g.font = `800 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = L.color ?? "#bff2ff"; g.fillText(s + (n < L.s.length && Math.floor(t * 6) % 2 ? "|" : ""), 540, yy);
    yy += tam * 1.45;
  }
  if (alarma) { const p = 0.5 + 0.5 * Math.sin(t * 14); g.fillStyle = `rgba(255,40,40,${0.12 * p})`; g.fillRect(0, 0, 1080, 1920); }
  g.restore();
}
// Lluvia de código (ceros y unos) muy suave arriba de todo.
export function codigo(g, t, t0, color = "95,208,255") {
  const u = tramo(t, t0, t0 + 0.4); if (u <= 0) return;
  g.save(); g.font = "700 34px Figtree"; g.textAlign = "center";
  for (let c = 0; c < 18; c++) {
    const x = 30 + c * 60, vel = 220 + (c * 73) % 160, off = (c * 397) % 1900;
    for (let i = 0; i < 9; i++) {
      const yy = ((t * vel + off + i * 44) % 2100) - 100; if (yy > 1150 && yy < 1420) continue;
      g.fillStyle = `rgba(${color},${u * (0.12 + 0.5 * (i / 9))})`; g.fillText((c * 7 + i * 3 + Math.floor(t * 8)) % 2 ? "1" : "0", x, yy);
    }
  }
  g.restore();
}
// Reloj grande: la manecilla avanza 5 minutos.
export function reloj(g, t, t0, tCinco) {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  const s = rebote(u), m = 5 * suave(tramo(t, t0 + 0.2, tCinco));
  g.save(); g.translate(540, 520); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.arc(8, 12, 260, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(0, 0, 260, 0, Math.PI * 2); g.fill();
  g.lineWidth = 22; g.strokeStyle = "#2a2d33"; g.stroke();
  g.fillStyle = "rgba(95,208,255,0.35)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 220, -Math.PI / 2, -Math.PI / 2 + m / 60 * Math.PI * 2); g.closePath(); g.fill();
  for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * Math.PI * 2); g.fillStyle = "#2a2d33"; g.fillRect(-6, -235, 12, i % 3 ? 26 : 44); g.restore(); }
  g.save(); g.rotate((10 + m / 60) / 12 * Math.PI * 2); g.fillStyle = "#2a2d33"; caja(g, -11, -130, 22, 140, 11); g.fill(); g.restore();
  g.save(); g.rotate(m / 60 * Math.PI * 2); g.fillStyle = "#e8473b"; caja(g, -7, -200, 14, 210, 7); g.fill(); g.restore();
  g.fillStyle = "#2a2d33"; g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill();
  g.restore();
  const a = tramo(t, tCinco - 0.1, tCinco + 0.15); if (a <= 0) return;
  g.save(); g.translate(540, 860); g.scale(rebote(a), rebote(a));
  g.font = "800 66px Figtree"; const w = g.measureText("¡5 MINUTOS!").width + 80;
  caja(g, -w / 2, -50, w, 100, 50); g.fillStyle = "#e8473b"; g.fill();
  texto(g, "¡5 MINUTOS!", 0, 2, 66, "#ffffff", 800);
  g.restore();
}
// Comparación final: DENTRO DEL JUEGO 18 AÑOS / AFUERA 5 MINUTOS.
export function comparacion(g, t, t0) {
  const filas = [["DENTRO DEL JUEGO", "18 AÑOS", "#f2c94c"], ["EN LA VIDA REAL", "5 MINUTOS", "#5fd0ff"]];
  filas.forEach(([a, b, col], i) => {
    const u = tramo(t, t0 + i * 0.35, t0 + i * 0.35 + 0.3); if (u <= 0) return;
    const y = 220 + i * 250;
    g.save(); g.translate(540, y); g.scale(rebote(u), rebote(u));
    caja(g, -430, -100, 860, 200, 36); g.fillStyle = "rgba(10,20,40,0.72)"; g.fill(); g.lineWidth = 6; g.strokeStyle = col; g.stroke();
    texto(g, a, 0, -48, 40, "#ffffff", 700);
    texto(g, b, 0, 30, 88, col, 800);
    g.restore();
  });
}

// ───────────── Parte 3 ─────────────
// El teléfono: vibra, «NÚMERO DESCONOCIDO» y burbujas que se escriben. msgs: [{ s, t0, color }].
export function movil(g, t, t0, msgs = [], quien = ["Número", "desconocido"]) {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  const vib = t < t0 + 0.9 ? Math.sin(t * 70) * 9 : 0;
  g.save(); g.translate(540 + vib, 130 + (1 - rebote(u)) * -500); g.scale(0.78, 0.78);
  caja(g, -300, 0, 600, 1000, 70); g.fillStyle = "#14171d"; g.fill();
  caja(g, -275, 25, 550, 950, 52); g.fillStyle = "#f4f7fb"; g.fill();
  caja(g, -80, 42, 160, 30, 15); g.fillStyle = "#14171d"; g.fill();
  g.fillStyle = "#e8edf3"; g.fillRect(-275, 90, 550, 130);
  g.fillStyle = "#9aa3ad"; g.beginPath(); g.arc(-185, 155, 42, 0, Math.PI * 2); g.fill();
  texto(g, quien[0] === "Número" ? "?" : quien[0][0], -185, 158, 52, "#ffffff", 800);
  g.textAlign = "left"; g.font = "800 38px Figtree"; g.fillStyle = "#14171d"; g.fillText(quien[0], -125, 135); g.fillText(quien[1], -125, 180);
  let y = 260;
  for (const m of msgs) {
    if (t < m.t0) break;
    const n = Math.floor((t - m.t0) * 34), s = m.s.slice(0, n);
    g.font = "700 40px Figtree";
    const lineas = []; let l = "";
    for (const w of s.split(" ")) { if (g.measureText(l + " " + w).width > 420 && l) { lineas.push(l); l = w; } else l = l ? l + " " + w : w; }
    lineas.push(l);
    const h = 40 + lineas.length * 52;
    caja(g, -245, y, 470, h, 30); g.fillStyle = m.color ?? "#2f6fd6"; g.fill();
    g.fillStyle = "#ffffff"; g.textAlign = "left"; g.textBaseline = "middle";
    lineas.forEach((ln, i) => g.fillText(ln, -215, y + 46 + i * 52));
    y += h + 30;
  }
  g.restore();
}
// Cuenta regresiva gigante: cada número entra con rebote en su segundo. nums: [[texto, t0], ...].
export function cuenta(g, t, nums) {
  for (let i = nums.length - 1; i >= 0; i--) {
    const [s, t0] = nums[i]; if (t < t0) continue;
    const u = tramo(t, t0, t0 + 0.2);
    g.fillStyle = `rgba(255,40,40,${0.18 * (1 - u)})`; g.fillRect(0, 0, 1080, 1920);
    g.save(); g.translate(720, 330); g.scale(0.5 + 0.5 * rebote(u), 0.5 + 0.5 * rebote(u));
    texto(g, s, 0, 0, 420, "#ff3b3b", 800, 28, "#ffffff");
    g.restore();
    return;
  }
}
// Contador de repeticiones: «REPETICIÓN #n».
export function repeticion(g, t, t0, n) {
  if (t < t0) return;
  const s = `REPETICIÓN #${n}`;
  g.save(); g.font = "800 50px Figtree"; const w = g.measureText(s).width + 80;
  caja(g, 540 - w / 2, 150, w, 92, 46); g.fillStyle = "rgba(10,20,40,0.65)"; g.fill();
  g.lineWidth = 5; g.strokeStyle = "#f2c94c"; g.stroke(); texto(g, s, 540, 197, 50, "#f2c94c", 800);
  g.restore();
}
// Flecha circular de «bucle».
export function bucle(g, t, t0) {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  g.save(); g.translate(540, 400); g.scale(rebote(u), rebote(u)); g.rotate(t * 2.2);
  g.lineWidth = 34; g.lineCap = "round"; g.strokeStyle = "#ffffff"; g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 18;
  g.beginPath(); g.arc(0, 0, 130, 0.3, Math.PI * 1.75); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); const a = Math.PI * 1.75, x = Math.cos(a) * 130, y = Math.sin(a) * 130;
  g.moveTo(x + 60, y - 10); g.lineTo(x - 20, y - 55); g.lineTo(x - 10, y + 45); g.closePath(); g.fill();
  g.restore();
}
// Pregunta final para comentarios.
export function pregunta(g, t, t0, s = "¿TÚ LO PRESIONARÍAS?", sub = "Comenta SÍ o NO") {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  g.save(); g.translate(540, 300); g.scale(rebote(u), rebote(u));
  g.font = "800 64px Figtree"; const w = g.measureText(s).width + 90;
  caja(g, -w / 2, -65, w, 130, 65); g.fillStyle = "#ff3b3b"; g.fill();
  g.lineWidth = 7; g.strokeStyle = "#ffffff"; g.stroke(); texto(g, s, 0, 3, 64, "#ffffff", 800);
  texto(g, sub, 0, 120, 44, "#ffffff", 800, 10, "rgba(0,0,0,0.7)");
  g.restore();
}

// ───────────── Parte 4 ─────────────
// El cielo se rompe como un vidrio: grietas que crecen desde un punto y luego caen pedazos.
export function grietas(g, t, t0, x = 540, y = 420) {
  const u = tramo(t, t0, t0 + 0.5); if (u <= 0) return;
  g.save(); g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineCap = "round"; g.shadowColor = "#bff2ff"; g.shadowBlur = 14;
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + 0.3 * Math.sin(i * 7.1), L = (380 + 260 * Math.abs(Math.sin(i * 3.3))) * u;
    let px = x, py = y; g.lineWidth = 7 - (i % 3) * 1.5; g.beginPath(); g.moveTo(px, py);
    for (let s = 1; s <= 6; s++) { const d = L * s / 6, q = a + 0.25 * Math.sin(i * 5 + s * 2.3); px = x + Math.cos(q) * d; py = y + Math.sin(q) * d * 1.2; if (py > 1150) break; g.lineTo(px, py); }
    g.stroke();
  }
  for (let r = 1; r <= 3; r++) { g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, d = r * 110 * u * (1 + 0.15 * Math.sin(i * 9)); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 1.2; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  const c = tramo(t, t0 + 0.6, t0 + 1.6);
  if (c > 0) for (let i = 0; i < 22; i++) {
    const sx = x + Math.cos(i * 2.4) * 260 * (0.3 + (i % 5) / 5), sy = y + Math.sin(i * 2.4) * 220 + c * c * (900 + (i % 4) * 300);
    if (sy > 1150 && sy < 1420) continue;
    g.save(); g.translate(sx, sy); g.rotate(i + c * 6 * (i % 2 ? 1 : -1)); g.fillStyle = `rgba(200,235,255,${0.8 * (1 - c)})`;
    g.beginPath(); g.moveTo(0, -40 - (i % 3) * 15); g.lineTo(35, 25); g.lineTo(-30, 30); g.closePath(); g.fill(); g.restore();
  }
  g.restore();
}
// Destellos dorados alrededor de un punto.
export function brilloDorado(g, t, t0, x, y) {
  const u = tramo(t, t0, t0 + 0.3); if (u <= 0) return;
  g.save(); g.translate(x, y);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + t * 0.8, d = 140 + 40 * Math.sin(t * 4 + i), s = (18 + 10 * Math.sin(t * 6 + i * 2)) * rebote(u);
    g.save(); g.translate(Math.cos(a) * d, Math.sin(a) * d); g.rotate(t * 2 + i); g.fillStyle = i % 2 ? "#fff2b0" : "#f2c94c";
    g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s * 0.35 : s; g.lineTo(Math.cos(k * Math.PI / 4) * r, Math.sin(k * Math.PI / 4) * r); } g.closePath(); g.fill(); g.restore();
  }
  g.restore();
}
// Contador que sube rápido: «NIVELES: 1 → 9999».
export function contadorNiveles(g, t, t0, t1) {
  const u = tramo(t, t0, t0 + 0.2); if (u <= 0) return;
  const n = Math.floor(1 + 9998 * Math.pow(tramo(t, t0, t1), 2.2)), s = `NIVELES: ${n.toLocaleString("es")}`;
  g.save(); g.globalAlpha = u; g.font = "800 60px Figtree"; const w = g.measureText(s).width + 90;
  caja(g, 540 - w / 2, 150, w, 110, 55); g.fillStyle = "rgba(10,20,40,0.7)"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#5fd0ff"; g.stroke();
  texto(g, s, 540, 206, 60, "#ffffff", 800); g.restore();
}

// Bordes oscuros (o rojos) que laten: la tensión de la parte 6. f 0-1.
export function acecho(g, t, f = 0.6, color = "0,0,0") {
  const p = f * (0.8 + 0.2 * Math.sin(t * 5));
  const q = g.createRadialGradient(540, 900, 380, 540, 960, 1150); q.addColorStop(0, `rgba(${color},0)`); q.addColorStop(1, `rgba(${color},${Math.max(0, Math.min(1, p))})`);
  g.save(); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); g.restore();
}

// Líneas de velocidad desde el centro (acción). f 0-1.
export function lineas(g, t, f = 0.6, color = "255,255,255", x = 540, y = 760) {
  const s = Math.floor(t * 18); g.save(); g.fillStyle = `rgba(${color},${0.55 * f})`;
  for (let i = 0; i < 46; i++) { const h = Math.sin(i * 127.1 + s * 311.7) * 43758.5453, r = h - Math.floor(h), a = (i + r) / 46 * Math.PI * 2, d0 = 640 + r * 330, w = 0.006 + 0.012 * r; g.beginPath(); g.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0 * 1.25); g.lineTo(x + Math.cos(a - w) * 1700, y + Math.sin(a - w) * 1900); g.lineTo(x + Math.cos(a + w) * 1700, y + Math.sin(a + w) * 1900); g.fill(); }
  g.restore();
}

// ── Parte 10 ──
// Número gigante de la cuenta regresiva.
export function cuentaF(g, t, t0, s) {
  const u = tramo(t, t0, t0 + 0.16); if (u <= 0) return; const e = 2.2 - 1.2 * suave(u);
  g.save(); g.translate(540, 430); g.scale(e, e); g.globalAlpha = u; g.shadowColor = "#ff2a2a"; g.shadowBlur = 60; texto(g, s, 0, 0, 380, "#ff3b3b", 800, 22, "#ffffff"); g.restore();
}
// Párpados que se abren: u 0 cerrado … 1 abierto.
export function parpados(g, u) {
  if (u >= 1) return; const h = 960 * (1 - u); g.save(); g.fillStyle = "#050308"; g.shadowColor = "#050308"; g.shadowBlur = 90;
  g.beginPath(); g.moveTo(-200, -200); g.lineTo(1280, -200); g.lineTo(1280, h * 0.8); g.quadraticCurveTo(540, h * 1.25, -200, h * 0.8); g.fill();
  g.beginPath(); g.moveTo(-200, 2120); g.lineTo(1280, 2120); g.lineTo(1280, 1920 - h * 0.8); g.quadraticCurveTo(540, 1920 - h * 1.25, -200, 1920 - h * 0.8); g.fill(); g.restore();
}
export function velo(g, a, rgb = "255,255,255") { if (a <= 0) return; g.save(); g.fillStyle = `rgba(${rgb},${Math.min(1, a)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
export function fin(g, t, t0) {
  const u = suave(tramo(t, t0, t0 + 0.6)); if (u <= 0) return;
  g.save(); g.globalAlpha = u; texto(g, "FIN", 540, 330 - 30 * (1 - u), 230, "#ffffff", 800, 26, "rgba(20,40,80,0.75)"); g.restore();
  const w = suave(tramo(t, t0 + 0.7, t0 + 1.2)); if (w > 0) { g.save(); g.globalAlpha = w; texto(g, "¿Qué historia quieres ahora?", 540, 1650, 58, "#ffffff", 800, 14, "rgba(20,40,80,0.8)"); g.restore(); }
}
