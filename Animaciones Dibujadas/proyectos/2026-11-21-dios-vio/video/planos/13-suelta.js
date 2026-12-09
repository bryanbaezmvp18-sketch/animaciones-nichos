import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Así que suelta ese dolor,» Barrido: de cerca, sus manos sostienen una piedra negra; en «suelta» se abren y la piedra
// cae a la oscuridad.
export const desde = "asi";
export const entrada = "barrido";
const T0 = f(8).inicio, Tsue = f(8).t("suelta"), Tdeja = f(8).t("deja");
const P = k.postura("sentada", "sostiene algo", 1, { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4, torso: 0.15 }), S = p.medidas(P);
const cae = (t) => { const u = Math.max(0, t - Tsue - 0.15); return 1400 * u * u; };
const cam = (t) => ({ x: S.manoA[0] - 60, y: S.manoA[1] - 30 + Math.min(260, cae(t) * 0.35), z: mz(2.1, 1.95, su(tr(t, T0, Tdeja))) });
export function dibuja(g, t) {
  const c = cam(t), abre = su(tr(t, Tsue, Tsue + 0.3));
  p.escenaCuarto(g, t, c, { P: k.postura("sostiene algo", null, 0, { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4, torso: 0.15, codoA: 0.35 * abre, brazoA: -0.2 * abre }), luna: 0.76, oscuro: 0.1, extra(g, s) {
    p.piedra(g, S.manoA[0] + 10, S.manoA[1] - 40 + cae(t), 62, (t - Tsue) * 2 * abre);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
