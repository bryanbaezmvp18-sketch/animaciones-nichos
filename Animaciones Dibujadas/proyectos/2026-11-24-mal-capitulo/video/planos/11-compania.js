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
// «…pero sí su compañía en medio de ellas.» Destello: en la misma escalera aparece a su lado una figura de luz que sube
// con ella; ella se endereza.
export const desde = (vv) => vv.frase(6).t("pero");
export const entrada = "destello";
import { paso, pos } from "./10-dificultades.js";
const T0 = f(6).t("pero"), Tcom = f(6).t("compania"), Tfin = f(7).inicio;
const cam = (t) => { const [x, y] = pos(paso(t)); return { x: x + 150, y: y - 240, z: 1.0 }; };
export function dibuja(g, t) {
  const c = cam(t), [x, y] = pos(paso(t)), luz = su(tr(t, T0, Tcom + 0.3));
  const P = k.andando((t - T0) * 5, 1.1), Pc = { ...P, torso: P.torso + 0.35 * (1 - luz) };
  ca.escenaEscalera(g, t, c, { cima: 0.4 + 0.5 * luz, gente: [{ P: Pc, x, y: y - k.alturaCadera(Pc) + 26, vida: false, triste: 0.8 * (1 - luz) }], extra(g) {
    const [xl, yl] = pos(paso(t) + 0.35), Pl = k.andando((t - T0) * 5 + 0.6);
    k.brillo(g, xl + 40, yl - 200, 420, "255,226,170", 0.8 * luz);
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.55 * luz; k.persona(g, xl + 40, yl - k.alturaCadera(Pl) + 26, Pl, { t, ropa: LUZ, sombra: false, ojos: 1 }); g.restore();
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
