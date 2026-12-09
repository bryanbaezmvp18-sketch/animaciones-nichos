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
// «…deja de pensar solamente en lo que te falta…» Barrido al primer plano: lo que le falta flota a su alrededor; cierra
// los ojos en paz y las burbujas se van.
export const desde = (vv) => vv.frase(7).t("deja");
export const entrada = "barrido";
const T0 = f(7).t("deja"), Tfal = f(7).t("falta"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.camaNoche(g, t, 0.8); g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, 1080, 1920);
  const paz = su(tr(t, Tfal - 0.4, Tfal + 0.3));
  const s = p.ella(g, t, 540, 1150, 2.1, { cara: k.expresion("preocupada", "paz", paz), pose: k.poseFrente("abajo", "manos al pecho", paz), luz: paz, semilla: 14 });
  p.deseos(g, t, s.cabeza[0], s.cabeza[1], mz(0.2, 1, su(tr(t, T0, Tfin + 0.3))), ["casa", "dinero", "corazon", "auto"]);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
