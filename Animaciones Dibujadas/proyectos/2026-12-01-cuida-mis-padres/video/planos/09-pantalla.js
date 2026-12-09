import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…y escuchar sus voces sin tener una pantalla de por medio.» Barrido: videollamada: sus padres saludan desde la pantalla y él
// la toca con la mano.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido";
const T0 = f(4).t("y"), Tpan = f(4).t("pantalla"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const X = 260, Y = 360, W = 560, H = 1000;
    g.fillStyle = "#0c0c10"; k.redondo(g, X - 22, Y - 22, W + 44, H + 44, 70); g.fill();
    g.save(); k.redondo(g, X, Y, W, H, 52); g.clip();
    k.fondoFoto(g, "casa-humilde", { x: 540, y: 900, z: 1.0 });
    const sal = (o) => k.poseFrente("abajo", "saluda", 0.6 + 0.4 * Math.sin(t * 7 + o));
    Q(g, t, PA, 450, 1350, 0.75, { cara: "ríe", habla: 0.4, pose: sal(0), giro: 0.2, semilla: 4 });
    Q(g, t, MA, 640, 1360, 0.72, { cara: "feliz", pose: sal(1), giro: -0.2, semilla: 5 });
    g.restore();
    const toca = su(tr(t, Tpan - 0.5, Tpan));
    p.el(g, t, 540, 2600, 1.4, { cara: "llora", pose: k.poseFrente("abajo", { izq: [-122, 272], der: [60, -300] }, toca), semilla: 9 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
