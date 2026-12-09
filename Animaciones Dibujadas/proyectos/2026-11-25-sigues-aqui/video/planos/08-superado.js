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
// «…no olvides cuánto has superado.» Barrido: arriba de la colina, al atardecer; la cámara sube por el camino que ya
// recorrió y cada vuelta se enciende.
export const desde = (vv) => vv.frase(4).t("no");
export const entrada = "barrido";
const T0 = f(4).t("no"), Tsup = f(4).t("superado"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  const c = { x: mz(380, 560, u), y: mz(1500, 1120, u), z: mz(1.2, 1.35, u) };
  p.colina(g, t, c, tr(t, T0, Tsup + 0.2), 1);
  p.conCam(g, c, (g) => k.figura(g, 620, 1115, { ...p.ELLA, cara: k.expresion("esperanza", "feliz", su(tr(t, Tsup, Tfin))), pose: k.poseFrente("abajo", "manos al pecho", su(tr(t, Tsup - 0.2, Tfin))), t, esc: 0.42, luz: 1, semilla: 9 }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.3 });
}
