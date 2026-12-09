// Las piezas de este vídeo: la lluvia, la llamita de la fe entre sus manos, la lista de planes tachada, la tormenta que
// se abre y el libro de su historia (con la página que se pasa y la luz que escribe).
import * as k from "#kit";

const { suave: su, tramo: tr, mez: mz, CINE } = k;

// ---------------------------------------------------------------- la lluvia (en pantalla)
const azL = k.azar(71);
const GOTAS = Array.from({ length: 320 }, () => ({ x: azL() * 1200 - 60, y: azL() * 1920, v: 1500 + azL() * 1200, l: 30 + azL() * 60, a: 0.08 + azL() * 0.22, w: 1 + azL() * 1.6 }));
export function lluvia(g, t, al = 1, viento = 0.08) {
  if (al <= 0.003) return;
  g.save(); g.lineCap = "round";
  for (const d of GOTAS) {
    const y = (d.y + t * d.v) % 1920, x = d.x - y * viento;
    g.strokeStyle = `rgba(190,205,230,${d.a * al})`; g.lineWidth = d.w;
    g.beginPath(); g.moveTo(x, y - d.l); g.lineTo(x + d.l * viento, y); g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------- la llamita de la fe entre sus manos
// (x, y): el centro de las manos; fuerza: 0..1 lo grande de la llama; tiembla: cuánto la mueve el viento.
export function llamaEnManos(g, t, x, y, esc = 1, fuerza = 1, tiembla = 0, cubre = 0) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // la llama
  const l = (40 + 90 * fuerza) * (1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 7.3)), b = Math.sin(t * 9) * 12 * tiembla + Math.sin(t * 3) * 4;
  k.luzCalida(g, 0, -l * 0.4, 260 + 380 * fuerza, 0.5 + 0.5 * fuerza);
  g.save(); g.globalCompositeOperation = "lighter";
  const fg = g.createRadialGradient(0, -l * 0.35, 0, 0, -l * 0.35, l * 0.8);
  fg.addColorStop(0, "rgba(255,245,210,1)"); fg.addColorStop(0.5, "rgba(255,180,80,0.85)"); fg.addColorStop(1, "rgba(255,120,40,0)");
  g.fillStyle = fg; g.beginPath(); g.moveTo(-16 - 10 * fuerza, 0); g.quadraticCurveTo(-20 - 8 * fuerza, -l * 0.5, b, -l); g.quadraticCurveTo(20 + 8 * fuerza, -l * 0.5, 16 + 10 * fuerza, 0); g.closePath(); g.fill();
  g.restore();
  k.brillo(g, 0, -l * 0.35, 120 + 160 * fuerza, "255,200,120", 0.7);
  // las manos en cuenco (y la de arriba, que la cubre del viento)
  const pg = g.createLinearGradient(-120, 0, 120, 60); pg.addColorStop(0, "#7a4a30"); pg.addColorStop(0.5, "#d99a6e"); pg.addColorStop(1, "#8a5a38");
  g.fillStyle = pg; g.beginPath(); g.moveTo(-130, -10); g.quadraticCurveTo(-120, 70, 0, 74); g.quadraticCurveTo(120, 70, 130, -10); g.quadraticCurveTo(70, 18, 0, 20); g.quadraticCurveTo(-70, 18, -130, -10); g.fill();
  g.strokeStyle = "rgba(90,50,30,0.6)"; g.lineWidth = 3; for (const dx of [-60, -25, 25, 60]) { g.beginPath(); g.moveTo(dx, 24); g.lineTo(dx * 1.15, 60); g.stroke(); }
  if (cubre > 0) { g.save(); g.translate(150 - 40 * cubre, -l * 0.7); g.rotate(-1.2 + 0.4 * cubre); g.globalAlpha = Math.min(1, cubre * 2); g.fillStyle = pg; k.redondo(g, -30, -110, 70, 190, 34); g.fill(); g.restore(); }
  // las mangas
  g.fillStyle = CINE.rojo; k.redondo(g, -330, 10, 220, 100, 44); g.fill(); k.redondo(g, 110, 10, 220, 100, 44); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la lista de planes
export const PLANES = ["Conseguir el trabajo", "Que él se quede", "Pagar todo a tiempo", "Mi familia unida", "Ser feliz este año"];
export function listaPlanes(g, t, tachados) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.55, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 1150, 900, 0.95);
  g.save(); g.translate(540, 1150); g.rotate(-0.035);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
  g.fillStyle = "#f1ece0"; g.fillRect(-330, -430, 660, 860); g.shadowColor = "rgba(0,0,0,0)";
  g.strokeStyle = "rgba(120,150,200,0.35)"; g.lineWidth = 2; for (let y = -330; y < 420; y += 80) { g.beginPath(); g.moveTo(-300, y + 30); g.lineTo(300, y + 30); g.stroke(); }
  g.fillStyle = "#2a2a3a"; g.font = "800 46px Figtree"; g.fillText("Mis planes", -280, -360);
  PLANES.forEach((p, i) => {
    const y = -250 + i * 120;
    g.strokeStyle = "#2a2a3a"; g.lineWidth = 3; g.strokeRect(-280, y - 30, 30, 30);
    g.fillStyle = "#2a2a3a"; g.font = "700 38px Figtree"; g.fillText(p, -230, y);
    const u = tachados[i] ?? 0;
    if (u > 0) { const w = g.measureText(p).width + 50; g.strokeStyle = "#d8342a"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(-285, y - 12); g.lineTo(-285 + (w + 10) * su(u), y - 12 - 6 * su(u)); g.stroke();
      if (u >= 1) { const xx = -285 + w + 40; g.beginPath(); g.moveTo(xx - 16, y - 34); g.lineTo(xx + 16, y - 2); g.moveTo(xx + 16, y - 34); g.lineTo(xx - 16, y - 2); g.stroke(); } }
  });
  g.restore();
}

// ---------------------------------------------------------------- la tormenta que se abre
const azN = k.azar(5);
const NUBES = Array.from({ length: 26 }, () => ({ x: azN() * 1500 - 210, y: 200 + azN() * 900, r: 160 + azN() * 220, lado: azN() < 0.5 ? -1 : 1 }));
export function tormenta(g, t, abre) {
  const cg = g.createLinearGradient(0, 0, 0, 1920); cg.addColorStop(0, k.mezColor("#1c2230", "#4a6a9a", abre)); cg.addColorStop(0.6, k.mezColor("#2a2e3a", "#f2b46a", abre)); cg.addColorStop(1, k.mezColor("#0a0a0c", "#3a2a20", abre));
  g.fillStyle = cg; g.fillRect(0, 0, 1080, 1920);
  if (abre > 0) { k.rayosLuz(g, t, 540, 300, 0, 900, 1700, abre, "255,226,170", 8, 4); k.brillo(g, 540, 380, 700 * abre, "255,226,170", 0.8 * abre); }
  for (const n of NUBES) {
    const x = n.x + n.lado * abre * 900, ng = g.createRadialGradient(x, n.y, 0, x, n.y, n.r);
    ng.addColorStop(0, `rgba(${k.mezColor("#4a4e5c", "#9a9aaa", abre * 0.5).slice(4, -1)},0.95)`); ng.addColorStop(0.6, `rgba(${k.mezColor("#353844", "#8a8a9a", abre * 0.5).slice(4, -1)},0.6)`); ng.addColorStop(1, "rgba(30,32,40,0)");
    g.fillStyle = ng; g.fillRect(x - n.r, n.y - n.r, 2 * n.r, 2 * n.r);
  }
  // el mar y su línea
  g.fillStyle = k.mezColor("#0a0c12", "#2a3448", abre); g.fillRect(0, 1450, 1080, 470);
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(200,210,230,${0.08 + 0.1 * abre})`; g.fillRect(0, 1470 + i * 32 + Math.sin(t * 2 + i) * 6, 1080, 2); }
  lluvia(g, t, 1 - abre, 0.15);
}

// ---------------------------------------------------------------- el libro de su historia
// pasa: 0..1 la página que se pasa; escribe: 0..1 lo escrito con luz en la página nueva.
export function libro(g, t, pasa, escribe) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(1, "#1a120c"); g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 1100, 950, 0.95);
  const cx = 540, cy = 1150, W = 440, H = 640;
  g.fillStyle = "#4a2a1a"; k.redondo(g, cx - W - 30, cy - H / 2 - 24, 2 * W + 60, H + 48, 20); g.fill();
  const pag = (x0, sombra) => { const pg = g.createLinearGradient(x0, 0, x0 + W, 0); pg.addColorStop(0, sombra ? "#cfc2a8" : "#f4ead6"); pg.addColorStop(1, sombra ? "#f4ead6" : "#cfc2a8"); g.fillStyle = pg; g.fillRect(x0, cy - H / 2, W, H); };
  pag(cx - W, false); pag(cx, true);
  // la página izquierda: el mal capítulo, gris
  const texto = (x0, titulo, col, n) => { g.fillStyle = col; g.font = "800 34px Figtree"; g.fillText(titulo, x0 + 40, cy - H / 2 + 80); g.fillStyle = "rgba(60,50,40,0.35)"; for (let i = 0; i < n; i++) g.fillRect(x0 + 40, cy - H / 2 + 130 + i * 42, W - 80 - (i % 3) * 40, 10); };
  texto(cx - W, "Capítulo 7", "#5a4a40", 11);
  g.fillStyle = "#5a4a40"; g.font = "700 30px Figtree"; g.fillText("El mal momento", cx - W + 40, cy - H / 2 + 116);
  // la página de la derecha (debajo): la nueva, que brilla
  g.save(); g.globalCompositeOperation = "lighter"; k.luzCalida(g, cx + W / 2, cy, 500, 0.5 * su(pasa)); g.restore();
  g.fillStyle = "#c8962e"; g.font = "800 34px Figtree"; g.globalAlpha = su(tr(pasa, 0.6, 1)); g.fillText("Capítulo 8", cx + 40, cy - H / 2 + 80); g.globalAlpha = 1;
  // la luz que escribe
  if (escribe > 0) {
    const L = 10, hecho = escribe * L;
    for (let i = 0; i < L; i++) {
      const u = Math.max(0, Math.min(1, hecho - i)); if (u <= 0) continue;
      const y = cy - H / 2 + 140 + i * 44, w = (W - 90 - (i % 3) * 36) * u;
      g.strokeStyle = "rgba(200,150,46,0.9)"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath();
      for (let x = 0; x <= w; x += 6) { const yy = y + Math.sin(x * 0.12 + i) * 5; x ? g.lineTo(cx + 40 + x, yy) : g.moveTo(cx + 40, yy); } g.stroke();
      if (u < 1) { k.brillo(g, cx + 40 + w, y, 90, "255,226,170", 0.9); }
    }
  }
  // la hoja que se pasa (de derecha a izquierda)
  if (pasa > 0 && pasa < 1) {
    const a = su(pasa) * Math.PI, w = W * Math.cos(a);
    g.save(); g.fillStyle = a < Math.PI / 2 ? "#f4ead6" : "#e8dcc4";
    g.beginPath(); g.moveTo(cx, cy - H / 2); g.lineTo(cx + w, cy - H / 2 - 30 * Math.sin(a)); g.lineTo(cx + w, cy + H / 2 + 30 * Math.sin(a)); g.lineTo(cx, cy + H / 2); g.closePath(); g.fill();
    g.strokeStyle = "rgba(60,40,20,0.3)"; g.lineWidth = 2; g.stroke();
    g.restore();
  }
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(cx - 3, cy - H / 2, 6, H);
}
