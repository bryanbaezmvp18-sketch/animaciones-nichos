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
// «…y aquí estás, de pie, luchando una vez más.» Destello: se levanta del suelo; en «de pie» queda erguida en la luz;
// en «luchando» da un paso al frente.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "destello";
const T0 = f(5).t("y"), Tpie = f(5).t("pie"), Tluc = f(5).t("luchando"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const sube = su(tr(t, T0 + 0.1, Tpie + 0.1)), luz = su(tr(t, T0, Tpie + 0.3)), paso = su(tr(t, Tluc - 0.1, Tluc + 0.6));
  vacio(g, 0.7 * luz);
  const s = mz(1.25, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tpie, 0.07);
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  const P = paso > 0 && paso < 1 ? k.andando(paso * 3.1, 0.8) : k.conVida(k.postura("arrodillada encogida", "mira arriba", sube, { torso: 0.1 * (1 - sube) }), t, 4);
  k.persona(g, mz(470, 580, paso), 1650 - k.alturaCadera(P), P, { t, triste: 1 - luz });
  g.restore();
  m.acabado(g, t, { bloom: 0.55 });
}
