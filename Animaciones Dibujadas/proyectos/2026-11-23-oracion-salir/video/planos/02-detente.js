import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…detente un momento y escucha esta oración.» Corte: de cerca, se detiene, cierra los ojos y se lleva la mano al
// pecho; el polvo en la luz de la ventana se queda quieto.
export const desde = "detente";
export const entrada = "barrido";
const T0 = f(1).t("detente"), Tmom = f(1).t("momento"), Tesc = f(1).t("escucha"), Tfin = f(2).inicio;
const P0 = k.postura("de pie", "mano al pecho", 1, { cuello: 0.2 }), S = k.persona(k.lienzo(4, 4).getContext("2d"), 380, p.SUELO - k.alturaCadera(P0), P0, { sombra: false });
const cam = (t) => ({ x: S.cabeza[0] - 40, y: S.cabeza[1] + 180, z: mz(2.0, 2.3, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = su(tr(t, T0, Tmom));
  p.escenaRecibidor(g, t, c, { sinLlaves: true, quieto: Math.min(t, Tmom), gente: [{ P: k.postura("de pie", "mano al pecho", u, { cuello: 0.2 * u }), x: 380, triste: 0, ojos: su(tr(t, Tmom - 0.2, Tmom + 0.2)) }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, aire: 0.4 });
}
