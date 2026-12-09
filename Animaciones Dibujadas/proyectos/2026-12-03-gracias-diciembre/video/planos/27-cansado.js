import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Y si alguien escucha esta oración con el corazón cansado,» Barrido: de noche, una mujer sentada en su cama escucha esta
// oración en el celular; su corazón apenas brilla.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tcan = f(12).t("cansado"), Tfin = f(12).t("recuerdale");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-nina", t, T0, Tfin, { oscuro: 0.45, tinte: "90,110,160", tinteAl: 0.3, z0: 1.08, z1: 1.14 });
  const s = k.figura(g, 540, 1800, { tipo: "joven-chica", postura: "sentada", silla: false, cara: "cansada", pose: "sostiene", t, esc: 1.1, semilla: 32 });
  const [mx, my] = medio(s);
  g.fillStyle = "#0c0c10"; k.redondo(g, mx - 45, my - 90, 90, 160, 16); g.fill(); g.fillStyle = "#9ac8ff"; k.redondo(g, mx - 36, my - 80, 72, 140, 10); g.fill();
  k.brillo(g, mx, my - 20, 260, "150,200,255", 0.5);
  const lat = 0.25 + 0.1 * Math.sin(t * 4);
  p.corazonLuz(g, s.pecho[0], s.pecho[1], 34, { al: su(tr(t, Tcan - 0.3, Tcan + 0.2)) * lat * 2 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
