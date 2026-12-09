import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «Trabajo, lucho, me esfuerzo…» Barrido: trabaja sin parar en su mesa; el reloj corre deprisa.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tluc = f(5).t("lucho"), Tfin = f(5).t("pero");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  p.reloj(g, (t - T0) * 30, 860, 600, 90, 6);
  k.luzCalida(g, 820, 1180, 700, 0.9);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tluc, 0.03), () => {
    p.elCara(g, t, 520, 1030, 1.35, { postura: "sentada", silla: false, cara: { enojo: 0.3, cierra: 0.3, triste: 0.3 }, pose: { izq: [-60 + Math.sin(t * 11) * 14, 200], der: [60 + Math.sin(t * 9 + 1) * 14, 200] }, semilla: 12 });
    g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
    p.facturas(g, t, 540, 1390, 0.6);
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
