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
const SENT = { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 };
const ORANDO_SENTADA = k.postura("sentada", null, 0, { brazoA: 0.45, codoA: 1.75, brazoB: 0.4, codoB: 1.7, cuello: 0.1 });
const vacio = (g, luz = 0, col = ["#07070c", "#141018"]) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); } };
// «…y después nos preguntamos por qué las cosas salieron mal.» Barrido hacia abajo: sentada en el suelo, al final del
// camino, con una nube de lluvia sobre ella.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "barrido-abajo";
const T0 = f(3).t("y"), Tpre = f(3).t("preguntamos"), Tmal = f(3).t("mal"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  vacio(g, 0.3, ["#0c0c14", "#1a1620"]);
  const s = mz(1.05, 1.2, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  const P = k.conVida(k.postura("en el suelo", null, 0, { cuello: -0.35 * su(tr(t, Tpre - 0.2, Tpre + 0.4)) }), t, 4);
  const sp = k.persona(g, 520, 1650 - k.alturaCadera(P) + 10, P, { t, triste: 1 });
  p.nubeLluvia(g, t, sp.cabeza[0], sp.cabeza[1] - 260, 1, su(tr(t, T0, T0 + 0.6)));
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
