import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Perdiste una oportunidad,» Barrido a una carta sobre la mesa; en «oportunidad» cae el sello rojo «RECHAZADO».
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Top = f(2).t("oportunidad"), Tfin = f(2).t("alguien");
export function dibuja(g, t) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.5, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  k.luzCalida(g, 560, 1000, 950, 1);
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Top + 0.25, 0.07);
  p.carta(g, t, 540, 1100, s, { sello: tr(t, Top + 0.05, Top + 0.3) });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
