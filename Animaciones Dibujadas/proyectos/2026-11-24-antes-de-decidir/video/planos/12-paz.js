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
// «Porque no todo lo que parece bueno para ti necesariamente te dará paz.» Destello: una caja dorada que brilla; ella
// alarga la mano; en «paz» la caja se apaga y se deshace en polvo.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tbue = f(7).t("bueno"), Tpaz = f(7).t("paz"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  vacio(g, 0.2);
  const s = mz(1.1, 1.4, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  const aparta = su(tr(t, Tpaz, Tfin));
  const P = k.conVida(k.postura("de pie", "sostiene algo", su(tr(t, T0, Tbue)) * (1 - aparta) * 0.9), t, 4);
  const acerca = su(tr(t, Tbue, Tpaz - 0.2)) * (1 - 0.6 * aparta);
  k.persona(g, mz(300, 450, acerca), 1650 - k.alturaCadera(P), P, { t, triste: 0.3 + 0.5 * aparta });
  g.fillStyle = "#2a1c12"; g.fillRect(620, 1470, 200, 22); g.fillRect(700, 1490, 40, 160);
  pu.caja(g, t, 720, 1470, 70, { brillo: 0.75 + 0.25 * Math.sin(t * 5), deshace: tr(t, Tpaz - 0.35, Tfin) });
  g.restore();
  m.acabado(g, t, { bloom: 0.5 });
}
