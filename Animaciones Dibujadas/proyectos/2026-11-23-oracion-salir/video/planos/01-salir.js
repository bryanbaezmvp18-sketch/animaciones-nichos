import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Antes de salir de casa hoy…» Fotograma 0: de mañana en el recibidor, con el sol entrando por la ventana; camina,
// toma las llaves del perchero y pone la mano en la puerta.
export const desde = 0;
const Tcas = f(1).t("casa"), Thoy = f(1).t("hoy"), Tdet = f(1).t("detente");
const xEn = (t) => mz(60, 380, su(tr(t, 0, Tcas + 0.1)));
const cam = (t) => ({ x: mz(300, 450, su(tr(t, 0, Tdet))), y: mz(1200, 1180, su(tr(t, 0, Tdet))), z: mz(0.85, 1.25, su(tr(t, 0, Tdet))) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Thoy, 0.05)), anda = t < Tcas + 0.05;
  const P = anda ? k.andando(t * 7) : k.postura("de pie", "sostiene algo", su(tr(t, Tcas, Thoy + 0.3)) * 0.8);
  p.escenaRecibidor(g, t, c, { sinLlaves: t > Tcas - 0.2, gente: [{ P, x: xEn(t), vida: !anda, triste: 0.2 }], extra(g, ss) {
    if (t > Tcas - 0.2) { g.strokeStyle = "#d9b060"; g.lineWidth = 4; g.beginPath(); g.arc(ss[0].manoA[0], ss[0].manoA[1] + 14, 12, 0, 7); g.stroke(); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
