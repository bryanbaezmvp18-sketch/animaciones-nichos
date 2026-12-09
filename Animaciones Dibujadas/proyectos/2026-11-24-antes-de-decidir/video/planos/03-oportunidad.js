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
// «A veces, por miedo a perder una oportunidad,» Barrido: un reloj de arena enorme; la arena cae deprisa.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tmie = f(2).t("miedo"), Tfin = f(2).t("tomamos");
export function dibuja(g, t) {
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tmie, 0.05);
  g.save(); g.translate(540, 1150); g.scale(s, s); g.translate(-540, -1150);
  p.relojArena(g, t, mz(0.15, 0.95, tr(t, T0, Tfin)), Math.sin(t * 2) * 0.02);
  g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
