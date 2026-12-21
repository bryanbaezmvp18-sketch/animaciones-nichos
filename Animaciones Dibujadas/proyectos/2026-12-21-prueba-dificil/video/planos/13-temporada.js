import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as de from "../deudas.js";
import * as eb from "../estoybien.js";
import * as vo from "../volver.js";
import * as ca from "../caracter.js";
import * as fa from "../familia.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// el protagonista de este video: chaqueta azul
const JOSE = { tipo: "hombre", ropa: { chaqueta: "#2f6bb0", chaqueta2: "#1d4578", claro: "#5f95d6" } };
const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#c2508a", chaqueta2: "#8a2f5e", claro: "#e07fb0", pelo: "#2a1a12" } };
const el = (g, t, x, suelo, esc, o = {}) => Q(g, t, JOSE, x, suelo, esc, { semilla: 7, ...o });
// «Que nunca olvide que una temporada difícil no significa una vida derrotada.» Barrido al parque en invierno: un
// árbol seco bajo un cielo gris y él, de pie, con frío; en «no significa» sale el sol: el árbol se llena de hojas y
// frutos, vuelven los colores y él sonríe.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tno = f(8).t("no"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, Tno - 0.2, Tno + 1.2));
  p.zoomEn(g, mz(420, 640, su(tr(t, T0, Tfin))), 1300, mz(1.2, 1.0, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tno, 0.05), () => {
    p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.04, z1: 1.08 });
    eb.arbol(g, t, 720, 1820, 1.25, u, 1 - u);
    el(g, t, 330, 1880, 1.1, { cara: k.expresion("triste", "feliz", u), pose: k.poseFrente("se abraza", "brazos abiertos", u), giro: 0.35, luz: 0.5 * u });
  });
    p.mariposas(g, t, 700, 1100, u, 6);
    p.lluviaRosas(g, t, u, 18, 5);
  al_gris(g, 1 - u);
  k.brillo(g, 900, mz(900, 300, u), 700, "255,226,170", 0.6 * u);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
function al_gris(g, a) { if (a <= 0.003) return; g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${0.85 * a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
