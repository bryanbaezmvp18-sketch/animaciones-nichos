import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡Pero aquella pregunta llegó a oídos del rey…» Barrido hacia arriba: la pregunta vuela como un susurro por encima de los tejados hasta la ventana del palacio oscuro.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido-v";
const T0 = f(5).inicio, Tfin = f(5).t("rey");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#2a1a3a", b: "#0a0610" });
  g.fillStyle = "#1a1220"; for (let i = 0; i < 6; i++) g.fillRect(i * 140 - 20, 1500 - (i % 3) * 60, 120, 500);
  g.fillStyle = "#24141e"; g.fillRect(620, 900, 420, 1100); for (let i = 0; i < 5; i++) g.fillRect(620 + i * 90, 860, 50, 50);
  const ve = 0.5 + 0.5 * ap(t, f(5).t("oidos") - 0.2, Tfin); g.fillStyle = `rgba(255,170,80,${ve})`; k.redondo(g, 780, 1050, 110, 170, 50); g.fill(); k.luzCalida(g, 835, 1130, 260, ve * 0.8);
  const q = tr(t, T0, f(5).t("oidos"));
  p.susurro(g, t, [120, 1350], [835, 1120], q);
  g.save(); g.globalAlpha = 1 - su(tr(q, 0.8, 1)); g.font = "900 160px Figtree"; g.textAlign = "center"; g.fillStyle = "#f2c050"; g.fillText("?", mz(120, 835, su(q)), mz(1350, 1120, su(q)) - Math.sin(Math.PI * q) * 140); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
