// Las piezas de «No esperes a que sea tarde». La familia de ella: mamá (moño), papá (canas), los abuelos, su hija,
// su esposo y su hermana. Todos de frente (k.figura).
import * as k from "#kit";
import * as tr_ from "./traicion.js";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, amanecer, lluvia, oscuro, corazonLuz, ellaPie, regalo, corazonesSuben, confeti } = tr_;
export const { reloj, pensamientos, celular: celularPeq, salaDia } = mi;
export const { sillaVacia, camaNoche } = si;

export const MAMA = { tipo: "mujer", pelo: "moño", lentes: true, ropa: { chaqueta: "#8a5a8c", chaqueta2: "#5e3c60", claro: "#b384b5", pelo: "#8a8078", piel: "#c08a66" } };
export const PAPA = { tipo: "hombre", pelo: "canas", bigote: true, ropa: { chaqueta: "#3a5a8c", chaqueta2: "#263d60", claro: "#5f84bb", pelo: "#a8a49e" } };
export const ABUELA = { tipo: "abuela" };
export const ABUELO = { tipo: "abuelo" };
export const HIJA = { tipo: "nina" };
export const ESPOSO = { tipo: "hombre", ropa: { chaqueta: "#4a6a3a", chaqueta2: "#30482a", claro: "#6a9a5a" } };
export const HERMANA = { tipo: "mujer", pelo: "coletas", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pelo: "#2a1a12" } };
export const quien = (g, t, P, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...P, ...o, ropa: { ...(P.ropa || {}), ...(o.ropa || {}) }, t, esc });

// ---------------------------------------------------------------- un abrazo de lado: dos figuras juntas, cada una con el brazo en la espalda de la otra
export function abrazoLado(g, t, A, B, x, suelo, esc, { caraA = "paz", caraB = "paz", juntos = 1, alB = 1, luz = 0 } = {}) {
  const sep = mz(330, 230, juntos) * esc;
  const pa = { izq: [-122, 272], der: [mz(122, 210, juntos), mz(272, 120, juntos)] }, pb = { izq: [mz(-122, -210, juntos), mz(272, 120, juntos)], der: [122, 272] };
  g.save(); g.globalAlpha *= alB; quien(g, t, B, x + sep / 2, suelo, esc, { cara: caraB, pose: pb, giro: -0.35, inclina: -0.12 * juntos, luz, semilla: 7 }); g.restore();
  quien(g, t, A, x - sep / 2, suelo, esc, { cara: caraA, pose: pa, giro: 0.35, inclina: 0.12 * juntos, luz, semilla: 3 });
}

// ---------------------------------------------------------------- el celular grande, con su pantalla
// modo: "llamada" (Mamá llamando, con «Luego»), "perdida", "escribe" (te quiero... y lo borra), "habla" (en llamada)
export function celularGrande(g, t, x, y, s, modo, u = 0, nombre = "Mamá") {
  g.save(); g.translate(x, y); g.scale(s, s);
  const W = 480, H = 900;
  g.fillStyle = "#0c0c10"; k.redondo(g, -W / 2 - 18, -H / 2 - 18, W + 36, H + 36, 60); g.fill();
  g.save(); k.redondo(g, -W / 2, -H / 2, W, H, 46); g.clip();
  const bg = g.createLinearGradient(0, -H / 2, 0, H / 2); bg.addColorStop(0, "#2a2440"); bg.addColorStop(1, "#4a2a3a"); g.fillStyle = bg; g.fillRect(-W / 2, -H / 2, W, H);
  g.textAlign = "center"; g.fillStyle = "#fff";
  if (modo === "llamada" || modo === "perdida" || modo === "habla") {
    // la foto de mamá en un círculo
    g.save(); g.beginPath(); g.arc(0, -200, 110, 0, Math.PI * 2); g.clip(); g.fillStyle = "#e8c8a0"; g.fillRect(-120, -320, 240, 240); k.figura(g, 0, -200 + k.altoCabeza("mujer") * 0.55, { ...MAMA, cara: "sonrie", t, esc: 0.55, sombra: false }); g.restore();
    if (modo === "llamada") { const pul = 1 + 0.08 * Math.sin(t * 10); g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 6; g.beginPath(); g.arc(0, -200, 130 * pul, 0, Math.PI * 2); g.stroke(); }
    g.font = "800 56px Figtree"; g.fillText(nombre, 0, -30);
    g.font = "600 32px Figtree"; g.fillStyle = "rgba(255,255,255,0.75)"; g.fillText(modo === "llamada" ? "llamando…" : modo === "perdida" ? "Llamada perdida" : "en llamada · 12:" + String(10 + Math.floor(t) % 50).padStart(2, "0"), 0, 20);
    if (modo === "llamada") {
      const toca = su(u);
      g.fillStyle = "#C9372C"; g.beginPath(); g.arc(-120, 300, 56 * (1 - 0.15 * Math.sin(Math.PI * toca)), 0, Math.PI * 2); g.fill();
      g.fillStyle = "#3a9a5a"; g.beginPath(); g.arc(120, 300, 56, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fff"; g.font = "700 30px Figtree"; g.fillText("Luego", -120, 400); g.fillText("Contestar", 120, 400);
    }
    if (modo === "perdida") { g.fillStyle = "#C9372C"; g.font = "800 120px Figtree"; g.fillText("!", 0, 260); }
    if (modo === "habla") { for (let i = 0; i < 12; i++) { const hh = 20 + Math.abs(Math.sin(t * 9 + i * 0.8)) * 70; g.fillStyle = "#F2A65A"; k.redondo(g, -165 + i * 30, 230 - hh / 2, 16, hh, 8); g.fill(); } }
  } else if (modo === "escribe") {
    g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(-W / 2, -H / 2, W, 120); g.fillStyle = "#fff"; g.font = "800 40px Figtree"; g.fillText(nombre, 0, -H / 2 + 75);
    const texto = "Te quiero ❤", n = Math.round(texto.length * (u < 0.6 ? u / 0.6 : 1 - (u - 0.6) / 0.4));
    g.fillStyle = "#fff"; k.redondo(g, -W / 2 + 30, 250, W - 60, 90, 45); g.fill();
    g.fillStyle = "#2a1a12"; g.textAlign = "left"; g.font = "600 40px Figtree"; const vis = texto.slice(0, Math.max(0, n)).replace("❤", ""); g.fillText(vis + (Math.floor(t * 3) % 2 ? "|" : ""), -W / 2 + 60, 308);
    if (n >= texto.length) corazonLuz(g, -W / 2 + 60 + g.measureText(vis).width + 26, 296, 14);
    // el teclado
    g.fillStyle = "#1a1626"; g.fillRect(-W / 2, 360, W, 200); g.fillStyle = "#3a3448"; for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) k.redondo(g, -W / 2 + 14 + i * 51, 375 + j * 58, 44, 48, 8), g.fill();
  }
  g.restore();
  g.restore();
  k.brillo(g, x, y, 320 * s, "160,180,255", 0.35);
}

// ---------------------------------------------------------------- el comedor: la mesa con una silla
export function comedor(g, t, c, extra) {
  conCam(g, c, (g) => {
    const bg = g.createLinearGradient(0, 0, 0, 1900); bg.addColorStop(0, "#4a3020"); bg.addColorStop(1, "#1a100a"); g.fillStyle = bg; g.fillRect(-1500, -1500, 4080, 4920);
    g.strokeStyle = "#1a100b"; g.lineWidth = 6; g.beginPath(); g.moveTo(540, -400); g.lineTo(540, 600); g.stroke();
    g.fillStyle = "#c8903e"; g.beginPath(); g.moveTo(440, 680); g.lineTo(640, 680); g.lineTo(590, 600); g.lineTo(490, 600); g.closePath(); g.fill();
    k.brillo(g, 540, 690, 300, "255,214,150", 0.8); k.luzCalida(g, 540, 900, 1000, 0.8);
    // el respaldo de la silla, detrás
    g.fillStyle = "#5a3a24"; g.fillRect(410, 1050, 24, 420); g.fillRect(646, 1050, 24, 420); g.fillRect(410, 1050, 260, 30); g.fillRect(410, 1150, 260, 20);
    extra?.(g);
    // la mesa delante
    g.fillStyle = "#6a3e22"; g.fillRect(-200, 1440, 1480, 40); g.fillStyle = "#3a2214"; g.fillRect(-200, 1480, 1480, 600);
    g.fillStyle = "#f2ece2"; g.beginPath(); g.ellipse(540, 1440, 120, 22, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#e8dccb"; g.fillRect(760, 1360, 50, 80); k.brillo(g, 785, 1340, 60, "255,214,150", 0.4);
  });
}

// ---------------------------------------------------------------- las hojas del calendario que vuelan (el tiempo que pasa)
export function hojasCalendario(g, t, u) {
  const az = k.azar(55);
  for (let i = 0; i < 18; i++) {
    const d = az() * 0.8, v = tr(u, d, d + 0.4); if (v <= 0 || v >= 1) continue;
    const x = 540 + (az() - 0.5) * 300 + v * (az() - 0.3) * 900, y = 1100 - v * 900 + Math.sin(v * 6 + i) * 60;
    g.save(); g.translate(x, y); g.rotate(v * (az() * 6 - 3)); g.globalAlpha = Math.sin(Math.PI * v);
    g.fillStyle = "#efe6d6"; g.fillRect(-90, -110, 180, 220); g.fillStyle = "#C9372C"; g.fillRect(-90, -110, 180, 50);
    g.fillStyle = "#3a2a20"; g.font = "800 90px Figtree"; g.textAlign = "center"; g.fillText(String(1 + Math.floor(az() * 30)), 0, 70);
    g.restore();
  }
}

// ---------------------------------------------------------------- las ondas de una voz (el audio de mamá)
export function ondasVoz(g, t, x, y, w, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha = al;
  for (let i = 0; i < 24; i++) { const hh = 20 + Math.abs(Math.sin(t * 7 + i * 0.6) * Math.sin(t * 3.1 + i)) * 160; g.fillStyle = "#F2A65A"; k.redondo(g, x - w / 2 + i * (w / 24), y - hh / 2, w / 24 - 8, hh, 8); g.fill(); }
  g.restore();
  k.brillo(g, x, y, w * 0.7, "255,190,120", 0.4 * al);
}

// la pantalla partida en dos llamadas (arriba ella, abajo los abuelos)
export function llamadaPartida(g, t, arriba, abajo) {
  g.save(); g.beginPath(); g.rect(0, 0, 1080, 950); g.clip(); arriba(g); g.restore();
  g.save(); g.beginPath(); g.rect(0, 970, 1080, 950); g.clip(); g.translate(0, 970); abajo(g); g.restore();
  g.fillStyle = "#e8dccb"; g.fillRect(0, 950, 1080, 20);
}
