import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…alguien se alejó de tu vida» Barrido al pasillo: la puerta abierta, llena de luz; alguien camina hacia ella y se
// va por ella, desvaneciéndose; ella tiende la mano.
export const desde = "alguien";
export const entrada = "barrido";
const T0 = f(2).t("alguien"), Tale = f(2).t("alejo"), Tfin = f(2).t("algo");
const cam = (t) => ({ x: mz(330, 380, su(tr(t, T0, Tfin))), y: 1260, z: mz(0.95, 1.05, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = tr(t, T0 - 0.2, Tfin + 0.1);
  const xa = mz(150, 560, u), se = su(tr(u, 0.55, 1));
  p.escenaPasillo(g, t, c, { abre: 0.8, luz: 1.3, gente: [
    { P: k.postura("de pie", "sostiene algo", su(tr(t, T0, Tale + 0.3)), { cuello: -0.05 }), x: -80, triste: 1 },
    { P: k.andando((t - T0) * 7), x: xa, vida: false, ropa: p.SOMBRA, triste: 0, al: 1 - se, semilla: 9 },
  ] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
