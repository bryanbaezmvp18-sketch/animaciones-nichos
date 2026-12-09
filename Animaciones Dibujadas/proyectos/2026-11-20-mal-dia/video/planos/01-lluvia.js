// «Si hoy estás teniendo un mal día… quiero que escuches esto.»
// Fotograma 0: de noche, bajo la lluvia, la cámara cae deprisa entre edificios oscuros hacia una sola ventana
// encendida, ámbar, la única de la calle. Frena al llegar y en «escuches» la ventana llena la pantalla: dentro, la
// persona sentada al borde de la cama, encorvada, junto a la lámpara. Reposa y se corta al cuarto en «Sé».
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
export const desde = 0;
const f1 = v.frase(1);
const Tesc = f1.t("escuches"), Tfin = v.frase(2).inicio;
export const llega = Tesc;

// la cámara: distancia al edificio y altura (cae deprisa y frena)
const D0 = 1000, VW = [540, 1000], VWW = 74, VWH = 96; // la ventana: centro, ancho y alto
const camD = k.claves([[0, 1900], [1.0, 760], [1.9, 300], [Tesc, 108], [Tfin, 88]]);
const camY = k.claves([[0, 60], [1.0, 600], [1.9, 880], [Tesc, 1000], [Tfin, 1000]]);
export const cam = (t) => ({ D: camD(t), y: camY(t) });

// ---------------------------------------------------------------- los edificios
const az = k.azar(4242);
function capa(n, zl, ancho, alto0, alto1, x0 = -1400, x1 = 2500) {
  const l = [];
  let x = x0;
  while (x < x1) {
    const w = ancho * (0.6 + az() * 0.8), top = mz(alto0, alto1, az());
    const vent = [];
    for (let j = top + 40; j < 4000; j += 70 + az() * 20) for (let i = x + 26; i < x + w - 40; i += 58) if (az() < 0.22) vent.push([i, j, az() < 0.75 ? "150,170,210" : CINE.ambarRgb, 0.15 + az() * 0.35]);
    l.push({ x, w, top, vent, tono: 12 + az() * 10 });
    x += w + 20 + az() * 60;
  }
  return { zl, l };
}
const LEJOS = capa(0, 4200, 300, -400, 700), MEDIO = capa(1, 1800, 260, 200, 900), CERCA = capa(2, -700, 380, -600, 300, -1500, 2600);
CERCA.l = CERCA.l.filter((b) => b.x + b.w < 150 || b.x > 930);
// el edificio de la ventana
const EDIF = { x: 300, w: 480, top: 560 };
const azE = k.azar(11), VENT_E = [];
for (let j = EDIF.top + 90; j < 4000; j += 190) for (let i = EDIF.x + 63; i < EDIF.x + EDIF.w - 40; i += 118) {
  if (Math.abs(i - VW[0]) < 30 && Math.abs(j - VW[1]) < 60) continue;
  VENT_E.push([i, j, azE() < 0.15 ? 0.1 : 0]);
}

const pantalla = (c, zl) => { const s = D0 / (zl + c.D); return { s, X: (x) => 540 + (x - 540) * s, Y: (y) => 960 + (y - c.y) * s }; };

function dibujaCapa(g, c, capa, oscuro) {
  const p = pantalla(c, capa.zl);
  if (capa.zl + c.D < 60) return;
  for (const b of capa.l) {
    const x = p.X(b.x), w = b.w * p.s, y = p.Y(b.top);
    if (x > 1200 || x + w < -120 || y > 2000) continue;
    const gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, `rgb(${b.tono * oscuro},${b.tono * 0.9 * oscuro},${b.tono * 1.1 * oscuro})`); gr.addColorStop(1, `rgb(${b.tono * 0.6 * oscuro},${b.tono * 0.55 * oscuro},${b.tono * 0.7 * oscuro})`);
    g.fillStyle = gr; g.fillRect(x, y, w, 2400);
    g.fillStyle = `rgba(150,170,210,${0.08 * oscuro})`; g.fillRect(x, y, w, Math.max(1, 3 * p.s));
    for (const [vx, vy, col, a] of b.vent) {
      const X = p.X(vx), Y = p.Y(vy);
      if (Y > 1980 || Y < -40) continue;
      g.fillStyle = `rgba(${col},${a * oscuro})`; g.fillRect(X, Y, 26 * p.s, 34 * p.s);
    }
  }
}

// ---------------------------------------------------------------- el cuarto, visto por la ventana
const sala = k.lienzo(1080, 1920), gs = sala.getContext("2d");
function verCuarto(t) {
  gs.setTransform(1, 0, 0, 1, 0, 0); gs.globalAlpha = 1; gs.globalCompositeOperation = "source-over";
  gs.fillStyle = "#000"; gs.fillRect(0, 0, 1080, 1920);
  gs.save(); gs.translate(540, 960); gs.scale(1.32, 1.32); gs.translate(-600, -1130);
  m.cuarto(gs, t, 1);
  m.sentada(gs, m.CADERA[0], m.CADERA[1], 1, { enc: 0.72 });
  m.celular(gs, t, 0);
  m.luzCuarto(gs, 1);
  gs.restore();
}

export function dibuja(g, t) {
  const c = cam(t);
  const vel = Math.abs(camY(t) - camY(t - 1 / 30)) * 30;
  // el cielo: nubes bajas iluminadas por la ciudad
  const cg = g.createLinearGradient(0, 0, 0, 1920);
  cg.addColorStop(0, "#07080d"); cg.addColorStop(0.6, "#121019"); cg.addColorStop(1, "#1d1512");
  g.fillStyle = cg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 1900, 1400, 0.35, "120,90,70");
  dibujaCapa(g, c, LEJOS, 0.7);
  k.luzCalida(g, 540, 1700, 1200, 0.2, "90,80,90");
  dibujaCapa(g, c, MEDIO, 0.9);

  // el edificio de la ventana
  const p = pantalla(c, 0);
  const ex = p.X(EDIF.x), ew = EDIF.w * p.s, ey = p.Y(EDIF.top);
  const eg = g.createLinearGradient(ex, 0, ex + ew, 0);
  eg.addColorStop(0, "#1c1716"); eg.addColorStop(0.5, "#231c19"); eg.addColorStop(1, "#141012");
  g.fillStyle = eg; g.fillRect(ex, ey, ew, 4000 * p.s);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, ex, ey, ew, Math.min(3000, 4000 * p.s)); g.restore();
  for (const [vx, vy, a] of VENT_E) {
    const X = p.X(vx) - 37 * p.s, Y = p.Y(vy) - 48 * p.s;
    if (Y > 2000 || Y + 96 * p.s < -100 || X > 1100 || X + 74 * p.s < -20) continue;
    g.fillStyle = "#0d0c11"; g.fillRect(X, Y, 74 * p.s, 96 * p.s);
    if (a) { g.fillStyle = `rgba(150,170,210,${a})`; g.fillRect(X, Y, 74 * p.s, 96 * p.s); }
    g.fillStyle = "#2e2622"; g.fillRect(X - 6 * p.s, Y + 96 * p.s, 86 * p.s, 8 * p.s);
  }
  // la ventana encendida
  const wx = p.X(VW[0] - VWW / 2), wy = p.Y(VW[1] - VWH / 2), ww = VWW * p.s, wh = VWH * p.s;
  k.luzCalida(g, p.X(VW[0]), p.Y(VW[1]), Math.max(260, 320 * p.s), 1); k.brillo(g, p.X(VW[0]), p.Y(VW[1]), Math.max(160, 140 * p.s), "255,200,140", 0.5 * (1 - su(tr(p.s, 3, 7))));
  if (ww > 120) {
    verCuarto(t);
    // lo que se ve: el centro del cuarto, con la proporción de la ventana
    const sw = 1080 * 0.82, sh = sw * VWH / VWW;
    g.drawImage(sala, 540 - sw / 2, 1020 - sh / 2, sw, sh, wx, wy, ww, wh);
  } else {
    const wg = g.createLinearGradient(wx, wy, wx + ww, wy + wh); wg.addColorStop(0, "#ffd9a0"); wg.addColorStop(1, "#d98a3e");
    g.fillStyle = wg; g.fillRect(wx, wy, ww, wh);
  }
  // el cristal: reflejo y gotas que resbalan
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  const rg = g.createLinearGradient(wx, wy, wx + ww, wy + wh); rg.addColorStop(0.2, "rgba(255,255,255,0)"); rg.addColorStop(0.32, "rgba(255,255,255,0.07)"); rg.addColorStop(0.45, "rgba(255,255,255,0)");
  g.fillStyle = rg; g.fillRect(wx, wy, ww, wh);
  m.lluvia(g, t * 0.12, 0.6, 0.5, wx, wy, ww, wh);
  g.restore();
  g.strokeStyle = "#2a221d"; g.lineWidth = Math.max(2, 7 * p.s); g.strokeRect(wx, wy, ww, wh);
  g.fillStyle = "#3a302a"; g.fillRect(wx - 8 * p.s, wy + wh, ww + 16 * p.s, 9 * p.s);

  // los edificios de delante pasan por los lados
  dibujaCapa(g, c, CERCA, 0.5);

  // la lluvia, más larga cuanto más deprisa cae la cámara
  m.lluvia(g, t, 1, 1 + Math.min(5, vel / 900));
  k.vineta(g, 0.7); k.grano(g, t, 0.07);
}
