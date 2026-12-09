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
// «Porque aunque hoy me cueste sonreír, sé que todavía tengo motivos para agradecer.» Zoom al primer plano: le cuesta,
// pero sonríe; a su alrededor se encienden sus motivos para agradecer.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tson = f(12).t("sonreir"), Tagr = f(12).t("agradecer"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  k.luzCalida(g, 540, 1100, 900, 0.6);
  const s = p.elCara(g, t, 540, 1150, 1.6, { cara: k.expresion("cansada", "sonrie", su(tr(t, Tson - 0.2, Tson + 0.6))), pose: "manos al pecho", luz: 0.6, semilla: 20 });
  p.logros(g, t, s.cabeza[0], s.cabeza[1] + 60, tr(t, Tson + 0.4, Tfin), ["corazon", "llave", "taza", "planta", "libro", "check"]);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
