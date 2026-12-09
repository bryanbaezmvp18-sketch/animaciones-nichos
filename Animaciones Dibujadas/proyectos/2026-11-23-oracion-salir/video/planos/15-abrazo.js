import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…sano y salvo, junto a quienes amo.» Corte: se abre la puerta: su hijo corre a abrazarla y su pareja sale detrás.
export const desde = "regresar";
const T0 = f(8).t("regresar"), Tsan = f(8).t("sano"), Tjun = f(8).t("junto"), Tamo = f(8).t("amo"), Tfin = f(9).inicio;
const cam = (t) => ({ x: mz(360, 420, su(tr(t, T0, Tfin))), y: mz(1300, 1350, su(tr(t, T0, Tfin))), z: mz(1.25, 1.45, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), abre = su(tr(t, T0, Tsan)), corre = tr(t, Tsan, Tjun);
  const xh = mz(560, 300, k.entra(corre)), llega = corre >= 1;
  p.escenaCasaFuera(g, t, c, { hora: 1, abre: 0.9 * abre, gente: [
    { P: llega ? k.postura("de pie", null, 0, { brazoA: 0.6, codoA: 0.9, cuello: 0.25 }) : k.postura("de pie", "sostiene algo", 0.4), x: 200, triste: 0 },
    { P: llega ? k.postura("de pie", null, 0, { brazoA: 1.3, codoA: 0.5, cuello: -0.3 }) : k.andando((t - Tsan) * 11), x: xh, esc: 0.62, mira: -1, ropa: p.HIJO, triste: 0, vida: llega, al: su(tr(t, Tsan - 0.1, Tsan + 0.1)) },
    { P: k.postura("de pie", "mano al pecho", su(tr(t, Tamo - 0.2, Tamo + 0.3))), x: mz(560, 470, su(tr(t, Tjun, Tamo))), mira: -1, ropa: p.PAREJA, triste: 0, al: su(tr(t, Tjun - 0.2, Tjun + 0.2)) },
  ] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
