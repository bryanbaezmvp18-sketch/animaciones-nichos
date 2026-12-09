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
// «…y valentía para aceptar lo que no puedes cambiar.» Barrido: de pie frente al viento, firme; en «aceptar» una mano de
// luz se posa en su hombro.
export const desde = (vv) => vv.frase(6).t("valentia");
export const entrada = "barrido";
const T0 = f(6).t("valentia"), Tace = f(6).t("aceptar"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  vacio(g, 0.25, ["#0c0e16", "#1c1a24"]);
  p.viento(g, t, 1 - 0.5 * su(tr(t, Tace, Tfin)));
  const s = mz(1.25, 1.35, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  const P = k.conVida(k.postura("de pie", "mira arriba", 0.4, { torso: 0.12 + Math.sin(t * 6) * 0.015 }), t, 4);
  const sp = k.persona(g, 520, 1650 - k.alturaCadera(P), P, { t, triste: 0.2 });
  const luz = su(tr(t, Tace - 0.2, Tace + 0.4));
  m.manoLuz(g, sp.hombro[0] - 40, sp.hombro[1] - 30, 0.55, 2.5, luz);
  k.luzCalida(g, sp.hombro[0], sp.hombro[1], 380, 0.7 * luz);
  g.restore();
  m.acabado(g, t, { bloom: 0.45 });
}
