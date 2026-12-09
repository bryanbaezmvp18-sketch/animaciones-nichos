import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const LUZ = { ...k.ROPA, chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };
// un espacio oscuro con suelo, para lo que pasa «dentro» de ella
const vacio = (g, luz = 0) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#07070c"); bg.addColorStop(1, "#141018"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); k.rayosLuz(g, 0, 540, -100, 0, 800, 1800, 0.8 * luz); } };
// «¿Vas a dejar de creer en Dios solo porque…» Fotograma 0: de noche, bajo la lluvia, una llamita entre sus manos que
// tiembla, muy de cerca; la cámara se aleja deprisa y la vemos de pie, sola, en la calle bajo la tormenta.
export const desde = 0;
const Tcre = f(1).t("creer"), Thoy = f(1).t("hoy");
const P = k.postura("de pie", "sostiene algo", 0.85, { cuello: 0.35, codoA: 0.6 });
const S = k.persona(k.lienzo(4, 4).getContext("2d"), 480, 1530 - k.alturaCadera(P), P, { sombra: false });
const lz = Math.log;
const cx = cl([[0, S.manoA[0] + 10], [1.3, 500], [Thoy, 500]]), cy = cl([[0, S.manoA[1] - 30], [1.3, 1150], [Thoy, 1140]]), cz = cl([[0, lz(5.5)], [1.3, lz(1.0)], [Thoy, lz(0.95)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tcre, 0.05));
  ca.escenaCalle(g, t, c, { hora: 2, gente: [{ P, x: 480, triste: 1 }], extra(g, ss) {
    p.llamaEnManos(g, t, ss[0].manoA[0] + 6, ss[0].manoA[1] - 8, 0.22, 0.55, 0.8);
  } });
  p.lluvia(g, t, 1, 0.12);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.4 });
}
