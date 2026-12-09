import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y llena mi corazón de tranquilidad.» Barrido vertical: junto a un río tranquilo cierra los ojos y respira; en su pecho se enciende un corazón de luz.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido-v";
const T0 = f(4).t("y"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "rio-dia", t, T0, Tfin, { z0: 1.04, z1: 1.1 });
  const c = ap(t, f(4).t("corazon") - 0.2, f(4).t("tranquilidad"));
  const s = p.mami(g, t, 540, 1260 + k.altoCabeza("mujer") * 2.0 - 300, 2.0, { cara: { cierra: 1, sonrisa: 0.4 }, pose: "mano al pecho", semilla: 9 });
  p.corazonLuz(g, s.pecho[0] - 30, s.pecho[1] + 50, 100 * c, { al: c });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
