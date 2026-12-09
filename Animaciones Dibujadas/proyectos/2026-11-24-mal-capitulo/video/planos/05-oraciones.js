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
// «…y que a veces sientes que tus oraciones no tienen respuesta.» Zoom: arrodillada frente a la ventana; sus palabras
// de luz suben y se pierden en la oscuridad sin que nada vuelva.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "zoom";
const T0 = f(2).t("y"), Tora = f(2).t("oraciones"), Tres = f(2).t("respuesta"), Tfin = f(3).inicio;
const P = k.postura("orando arriba"), CAD = [430, 1640 - k.alturaCadera(k.postura("arrodillada"))];
const PAL = ["Dios, ayúdame", "por favor", "¿me escuchas?", "te necesito"].map((texto, i) => ({ texto, t0: T0 + 0.2 + i * 0.4, dx: [-40, 60, -10, 40][i] }));
const cam = (t) => ({ x: mz(560, 600, su(tr(t, T0, Tfin))), y: mz(1150, 1000, su(tr(t, T0, Tfin))), z: mz(1.3, 1.15, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P, cadera: CAD, luna: 0.6, oscuro: 0.15, extra(g, s) {
    m.manosJuntas(g, s.manoA[0] + 8, s.manoA[1] + 6, 0.95);
    for (const w of PAL) {
      const a = t - w.t0; if (a <= 0) continue;
      const y = s.manoA[1] - 60 - a * 210, se = 1 - su(tr(t, Tres - 0.1 + w.dx * 0.002, Tres + 0.5));
      const sy = 960 + (y - c.y) * c.z;
      m.palabraLuz(g, w.texto, s.manoA[0] + 80 + w.dx * su(tr(a, 0, 1)), y, 30 / c.z * 1.4, su(tr(a, 0, 0.35)) * se * su(tr(sy, 480, 600)));
    }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
