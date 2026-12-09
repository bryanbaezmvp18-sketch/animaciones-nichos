import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «Dios estuvo contigo en tus días más oscuros,» Barrido a la noche de lluvia: arrodillada, llora; en «contigo» una
// mano de luz se posa en su hombro.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tcon = f(6).t("contigo"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#1a1a26", "#040408");
  const luz = su(tr(t, Tcon - 0.2, Tcon + 0.5));
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1760, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("llora", "paz", su(tr(t, Tcon + 0.3, Tfin))), pose: k.poseFrente("cara en las manos", "manos al pecho", su(tr(t, Tcon + 0.2, Tfin))), t, esc: 1.25, luz, semilla: 12 });
    m.manoLuz(g, s.hombros[1][0] + 40, s.hombros[1][1] - 60, 0.8, 2.6, luz);
    k.luzCalida(g, s.hombros[1][0], s.hombros[1][1], 600, 0.8 * luz);
  });
  p.lluvia(g, t, 1 - 0.6 * luz);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
