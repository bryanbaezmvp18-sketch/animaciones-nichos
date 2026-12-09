import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…emprendieron un largo viaje hasta Jerusalén.» Barrido: la caravana de los tres sabios en camellos cruza las dunas al atardecer; las capas se mueven a distinta velocidad y al final aparecen las murallas de Jerusalén.
export const desde = (vv) => vv.frase(3).t("emprendieron");
export const entrada = "barrido";
const T0 = f(3).t("emprendieron"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1400); sk.addColorStop(0, "#4a2a5a"); sk.addColorStop(1, "#f09050"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 300, 1050, 450, "255,214,150", 0.8); g.fillStyle = "#ffd890"; g.beginPath(); g.arc(300, 1050, 110, 0, Math.PI * 2); g.fill();
  const jer = ap(t, f(3).t("hasta") - 0.2, f(3).t("jerusalen") + 0.3);
  g.save(); g.globalAlpha = jer; g.fillStyle = "#5a3040"; g.fillRect(mz(1100, 560, jer), 1050, 500, 120); for (let i = 0; i < 6; i++) g.fillRect(mz(1100, 560, jer) + i * 90, 1010, 50, 40); g.fillRect(mz(1100, 560, jer) + 180, 940, 110, 120); g.restore();
  p.dunas(g, t, t * 0.8);
  const pa = t * 4, x0 = mz(-100, 260, u(t));
  for (let i = 2; i >= 0; i--) p.sabioEnCamello(g, t, i, x0 + i * 300, 1820 - i * 30, 0.75 - i * 0.05, pa + i);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
