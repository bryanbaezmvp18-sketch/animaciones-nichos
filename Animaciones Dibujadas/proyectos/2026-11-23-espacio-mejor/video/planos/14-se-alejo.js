import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «…o por qué alguien se alejó de tu vida.» Barrido al camino de noche: alguien se aleja y se pierde en la oscuridad.
export const desde = "alguien";
export const entrada = "barrido";
const T0 = f(7).t("alguien"), Tale = f(7).t("alejo"), Tfin = f(8).inicio;
const XE = -250;
const cam = (t) => ({ x: mz(-40, 60, su(tr(t, T0, Tfin))), y: pu.yCamino(XE) - 330, z: 0.85 });
export function dibuja(g, t) {
  const c = cam(t);
  pu.camino(g, t, c, 0.12, (g) => {
    const xa = mz(XE + 220, XE + 1000, tr(t, T0 - 0.3, Tfin)), Pa = k.andando((t - T0) * 6.5);
    g.save(); g.globalAlpha = 1 - su(tr(t, Tale, Tfin)); k.persona(g, xa, pu.yCamino(xa) - k.alturaCadera(Pa) * 0.7, Pa, { esc: 0.7, t, ropa: re.EL, triste: 0 }); g.restore();
    const P = k.conVida(k.postura("de pie", "sostiene algo", su(tr(t, T0, Tale)) * 0.7), t, 3);
    k.persona(g, XE, pu.yCamino(XE) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 1 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
