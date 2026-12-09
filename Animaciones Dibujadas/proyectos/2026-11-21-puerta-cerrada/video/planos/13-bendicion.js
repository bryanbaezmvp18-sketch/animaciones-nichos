import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Porque lo que hoy llamas rechazo, mañana podrías llamarlo bendición.» Destello a la carta: el sello «RECHAZADO»;
// en «mañana» gira y se vuelve de oro: «BENDICIÓN»; rayos de luz.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Trec = f(9).t("rechazo"), Tman = f(9).t("manana"), Tben = f(9).t("bendicion"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.5, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  const oro = su(tr(t, Tman, Tben + 0.1));
  k.luzCalida(g, 560, 1000, 950, 1 + oro * 0.6);
  k.rayosLuz(g, t, 540, -100, 0, 900, 1500, 0.8 * oro);
  const s = mz(1.06, 1.16, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Trec, 0.05) * k.golpeZoom(t, Tben, 0.06);
  p.carta(g, t, 540, 1100, s, { sello: 1, oro });
  m.acabado(g, t, { bloom: 0.4 + 0.3 * oro, bokeh: 0.6 });
}
