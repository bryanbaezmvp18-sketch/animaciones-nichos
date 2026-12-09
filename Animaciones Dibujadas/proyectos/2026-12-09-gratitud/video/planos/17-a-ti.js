import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y a ti, que escuchas esta oración, quiero recordarte algo:» Zoom: ella mira a la cámara de cerca, te señala y luego se lleva la mano al pecho.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.12, z1: 1.18, oscuro: 0.1 });
  p.mami(g, t, 540, 1280 + k.altoCabeza("mujer") * 2.1 - 300, 2.1, { cara: "sonrie", habla: 0.6, pose: k.poseFrente("señala", "mano al pecho", ap(t, f(10).t("quiero") - 0.2, f(10).t("quiero") + 0.3)), semilla: 17 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
