import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «¿Alguna vez lloraste porque una puerta se cerró…» Fotograma 0: corre por el pasillo hacia una puerta entreabierta
// llena de luz; en «cerró» se le cierra en la cara (golpe de zoom) y la luz se corta.
export const desde = 0;
const Tcer = f(1).t("cerro"), Tjus = f(1).t("justo");
const xEn = (t) => mz(-260, 290, Math.min(1, t / (Tcer - 0.05)));
const cam = (t) => ({ x: mz(330, 470, su(tr(t, 0, Tcer))), y: mz(1280, 1300, su(tr(t, 0, Tcer))), z: mz(0.78, 1.08, su(tr(t, 0, Tjus))) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tcer + 0.05, 0.09));
  const cierra = su(tr(t, Tcer - 0.12, Tcer + 0.06)), corre = t < Tcer - 0.05;
  const P = corre ? k.andando(t * 13, 1.5) : k.postura("de pie", "sostiene algo", su(tr(t, Tcer, Tjus + 0.2)) * 0.6, { torso: 0.1 });
  p.escenaPasillo(g, t, c, { abre: 0.62 * (1 - cierra), luz: mz(1.2, 0.3, cierra), gente: [{ P, x: xEn(t), vida: false, triste: 0.9 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
