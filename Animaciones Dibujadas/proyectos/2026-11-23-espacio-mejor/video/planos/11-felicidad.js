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
// «…y hasta tu propia felicidad.» Zoom al lago al amanecer: de pie en una roca, sonríe; su reflejo brilla.
export const desde = "hasta";
export const entrada = "zoom";
const T0 = f(6).t("hasta"), Tfel = f(6).t("felicidad"), Tfin = f(7).inicio;
const [PX, PY] = re.PIE_LAGO, E = 0.7;
const cam = (t) => ({ x: PX + 20, y: mz(PY - 160, PY - 120, su(tr(t, T0, Tfin))), z: mz(1.2, 1.35, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), brillo = su(tr(t, Tfel - 0.3, Tfel + 0.3));
  const P = k.conVida(k.postura("de pie", "mira arriba", 0.5 + 0.3 * brillo), t, 3);
  re.lago(g, t, c, (g, espejo) => { k.persona(g, PX, PY - k.alturaCadera(P) * E, P, { esc: E, t, triste: 0, sombra: !espejo }); }, 0.4 + 0.6 * brillo);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
