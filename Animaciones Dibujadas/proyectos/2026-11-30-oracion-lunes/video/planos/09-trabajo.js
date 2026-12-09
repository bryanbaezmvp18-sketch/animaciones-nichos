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
// «Dios mío, bendice mi trabajo,» Barrido: en su escritorio, trabaja; un rayo de luz baja sobre ella.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tben = f(4).t("bendice"), Tfin = f(4).t("hogar") - 0.08;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a1c", "#100a06");
  const u = su(tr(t, Tben - 0.2, Tben + 0.5));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.8 * u);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.ella(g, t, 520, 1030, 1.35, { postura: "sentada", silla: false, cara: k.expresion("neutra", "sonrie", u), pose: { izq: [-60 + Math.sin(t * 10) * 10, 200], der: [60, 200] }, luz: u, semilla: 7 });
    g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
    g.fillStyle = "#1a1a24"; k.redondo(g, 640, 1230, 300, 180, 12); g.fill(); g.fillStyle = "#8ab0e8"; g.fillRect(656, 1246, 268, 148);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
