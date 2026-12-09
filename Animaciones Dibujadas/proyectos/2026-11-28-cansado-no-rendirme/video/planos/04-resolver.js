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
// «…y con muchas cosas que no sé cómo resolver.» Barrido: en la mesa, las facturas; se agarra la cabeza y los signos de
// pregunta giran a su alrededor.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "barrido";
const T0 = f(2).t("y"), Tres = f(2).t("resolver"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  k.luzCalida(g, 820, 1180, 700, 0.8);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 520, 1030, 1.35, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 5 });
    g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
    p.facturas(g, t, 540, 1390, 0.8);
    p.preguntas(g, t, s.cabeza[0], s.cabeza[1] + 60, su(tr(t, T0 + 0.2, T0 + 0.6)) * 0.8);
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
