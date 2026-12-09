import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Porque mis hijos podrán crecer» Barrido: la madre mira la foto; dentro, el niño se vuelve hombre.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tc = f(10).t("crecer"), Tfin = f(10).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, Tc - 0.3, Tc + 0.4));
  M.marcoFoto(g, 600, 760, 560, 700, () => {
    g.fillStyle = "#cfe0f0"; g.fillRect(300, 400, 600, 720);
    g.save(); g.globalAlpha = 1 - u; Q(g, t, M.NINO, 600, 1080, 0.55, { cara: "feliz", pose: "saluda", semilla: 8 }); g.restore();
    g.save(); g.globalAlpha = u; Q(g, t, M.HIJO, 600, 1150, 0.62, { cara: "sonrie", pose: "abajo", semilla: 9 }); g.restore();
  });
  Q(g, t, M.MADRE, 230, 1900, 1.05, { cara: k.expresion("sonrie", "triste", u * 0.5), pose: "mano al pecho", giro: 0.45, semilla: 21 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
