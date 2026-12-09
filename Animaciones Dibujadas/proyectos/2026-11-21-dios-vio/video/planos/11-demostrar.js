import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «No necesitas demostrarle a nadie cuánto te lastimaron.» Corte: delante de la sala iluminada, ella sostiene su
// corazón agrietado hacia ellas, que no miran; en «nadie» se desvanecen en la oscuridad; ella baja el corazón.
export const desde = (vv) => vv.frase(6).inicio;
const T0 = f(6).inicio, Tnad = f(6).t("nadie"), Tlas = f(6).t("lastimaron"), Tfin = f(7).inicio;
const ELLA = [1120, 1700];
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: mz(800, 860, u), y: mz(1280, 1300, u), z: mz(0.85, 0.95, u) }; };
export function dibuja(g, t) {
  const c = cam(t), baja = su(tr(t, Tlas - 0.2, Tlas + 0.4));
  p.escenaSala(g, t, c, { risa: 0.6, desvanece: su(tr(t, Tnad - 0.1, Tlas + 0.2)), extra(g) {
    const P = k.conVida(k.postura("sostiene algo", "de pie", baja, { cuello: 0.15 + 0.2 * baja }), t, 4);
    const s = k.persona(g, ELLA[0], ELLA[1] - k.alturaCadera(P), P, { t, semilla: 4, mira: -1, triste: 1 });
    p.corazon(g, t, s.manoA[0] - 10, s.manoA[1] - 40, 46, { grietas: 1, brillo: 0.6 });
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
