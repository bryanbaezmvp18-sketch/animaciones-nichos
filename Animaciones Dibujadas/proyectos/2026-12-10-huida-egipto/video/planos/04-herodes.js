import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «El rey Herodes había descubierto que un niño había nacido en Belén…» Barrido vertical: Herodes lee un pergamino en su trono; en él aparece la estrella sobre Belén y su cara cambia.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido-v";
const T0 = f(3).inicio, Tfin = f(3).t("temia");
export function dibuja(g, t) {
  p.salaTrono(g, t, { rojo: 0.25 * ap(t, f(3).t("belen"), Tfin) });
  p.trono(g, 330, 1750, 0.9);
  p.fig(g, t, p.HERODES, 330, 1750, 0.9, { postura: "sentada", silla: false, cara: k.expresion("neutra", "sorpresa", ap(t, f(3).t("nacido"), f(3).t("belen"))), pose: "sostiene", giro: 0.35 });
  p.zoomEn(g, 720, 900, 1.0, () => p.pergamino(g, t, 720, 900, 0.75, tr(t, T0, f(3).t("descubierto") + 0.3), 0));
  const b = ap(t, f(3).t("belen") - 0.2, f(3).t("belen") + 0.2);
  g.save(); g.globalAlpha = b; g.fillStyle = "#6a3a1a"; for (let i = 0; i < 5; i++) g.fillRect(620 + i * 40, 1040 - (i % 2) * 20, 32, 50 + (i % 2) * 20); g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("Belén", 720, 1150); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
