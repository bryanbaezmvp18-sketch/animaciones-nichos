import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…protege a quienes salen cada mañana a trabajar» Barrido a la calle de la mañana: la gente sale a trabajar y su esposo se
// despide con la mano; cada uno lleva una lucecita que lo protege.
export const desde = (vv) => vv.frase(8).t("protege");
export const entrada = "barrido";
const T0 = f(8).t("protege"), Tfin = f(8).t("y");
export function dibuja(g, t) {
  manana(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#5a4a3a"; g.fillRect(0, 1650, 1080, 270);
    for (let i = 0; i < 9; i++) { const bx = i * 125 - 30, bh = 300 + ((i * 53) % 220); g.fillStyle = "#8a6a5a"; g.fillRect(bx, 1650 - bh, 110, bh); g.fillStyle = "rgba(255,240,200,0.6)"; for (let j = 0; j < 4; j++) g.fillRect(bx + 18 + (j % 2) * 44, 1650 - bh + 30 + Math.floor(j / 2) * 70, 26, 36); }
    p.gentePasa(g, t, 1700, 0.85);
    for (let i = 0; i < 4; i++) { const dir = i % 2 ? -1 : 1, v_ = 160 + i * 30, x = ((t * v_ * dir + i * 380) % 1600 + 1600) % 1600 - 260; k.brillo(g, x, 1500, 160, "255,214,150", 0.4); }
    const s = ESPOSO(g, t, 720, 1810, 1.0, { cara: "sonrie", pose: "saluda", giro: -0.3, semilla: 3 });
    ca.cupula(g, t, 720, 1810, 300, su(tr(t, T0 + 0.3, T0 + 0.9)));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
