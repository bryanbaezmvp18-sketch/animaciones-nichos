import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…justo cuando más deseabas que se abriera?» Corte: de cerca, su mano contra la puerta cerrada; golpea; la luz de
// debajo, que ya no la deja pasar.
export const desde = "justo";
const T0 = f(1).t("justo"), Tcua = f(1).t("cuando"), Tdes = f(1).t("deseabas"), Tfin = f(2).inicio;
const cam = (t) => ({ x: mz(430, 450, su(tr(t, T0, Tfin))), y: mz(1180, 1220, su(tr(t, T0, Tfin))), z: mz(1.9, 2.15, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  const golpe = Math.max(0, Math.sin((t - Tcua) * 12)) * (t > Tcua && t < Tdes + 0.5 ? 1 : 0);
  const P = k.postura("de pie", "sostiene algo", 0.9, { torso: 0.08, cuello: 0.25, brazoA: -0.1 - 0.12 * golpe });
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.35 + 0.05 * Math.sin(t * 2), gente: [{ P, x: 270, triste: 1 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
