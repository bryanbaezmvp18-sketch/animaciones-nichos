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
// «Porque no importa cómo terminó la semana pasada,» Barrido: la hoja de la semana pasada se arranca del calendario.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tpas = f(11).t("pasada"), Tfin = f(11).t("hoy");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  p.calendarioLunes(g, t, 540, 1150, 1.0, 1);
  // la hoja vieja que se arranca, gris
  const pa = tr(t, Tpas - 0.5, Tfin);
  g.save(); g.translate(540, 1150); g.translate(0, -170); g.rotate(-0.9 * su(pa)); g.translate(260 * su(pa), 500 * pa * pa); g.globalAlpha = 1 - su(tr(pa, 0.6, 1));
  g.fillStyle = "#8a8480"; g.fillRect(-260, 0, 520, 470); g.fillStyle = "#4a4448"; g.font = "800 70px Figtree"; g.textAlign = "center"; g.fillText("SEMANA", 0, 200); g.fillText("PASADA", 0, 290);
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
