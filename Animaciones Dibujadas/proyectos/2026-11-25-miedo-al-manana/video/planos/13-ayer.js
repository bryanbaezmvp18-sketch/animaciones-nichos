import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Recuerda que el mismo Dios que te sostuvo ayer…» Destello a un recuerdo en sepia: una mano de luz enorme la sostiene,
// arrodillada y llorando, y en «ayer» ella levanta la cara en paz. «AYER».
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tsos = f(7).t("sostuvo"), Taye = f(7).t("ayer"), Tfin = f(7).t("fuerzas");
export function dibuja(g, t) {
  oscuro(g, "#4a3420", "#120c06");
  const z = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1200); g.scale(z, z); g.translate(-540, -1200);
  const u = su(tr(t, T0 + 0.2, Tsos + 0.3));
  m.manoLuz(g, 540, 1560, 3.2, 0, u);
  k.figura(g, 520, 1440, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("llora", "paz", su(tr(t, Taye - 0.2, Taye + 0.4))), pose: k.poseFrente("cara en las manos", "manos al pecho", su(tr(t, Taye - 0.2, Taye + 0.4))), t, esc: 0.6, luz: u, semilla: 2 });
  g.restore();
  // el tono sepia de recuerdo
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(170,120,60,0.55)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  k.palabraAnimada(g, "AYER", 540, 700, t, Taye - 0.05, { tam: 130 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
