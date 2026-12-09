import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…pero darían todo por poder abrazar hoy a sus padres.» Barrido: abre los brazos para abrazar a sus padres… que se
// desvanecen en polvo de luz; se queda abrazando el aire.
export const desde = (vv) => vv.frase(1).t("pero");
export const entrada = "barrido";
const T0 = f(1).t("pero"), Tabr = f(1).t("abrazar"), Tpad = f(1).t("padres"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35, z0: 1.1, z1: 1.18 });
  const va = su(tr(t, Tabr, Tpad + 0.5));
  g.save(); g.globalAlpha = 1 - va; Q(g, t, PA, 720, 1830, 0.95, { cara: "feliz", pose: "brazos abiertos", giro: -0.4, semilla: 4 }); Q(g, t, MA, 900, 1840, 0.9, { cara: "feliz", pose: "brazos abiertos", giro: -0.4, semilla: 5 }); g.restore();
  if (va > 0 && va < 1) { const az = k.azar(9); for (let i = 0; i < 70; i++) k.brillo(g, 800 + (az() - 0.5) * 360, 1100 + az() * 700 - va * 500 * az(), 14, "255,226,170", (1 - va) * az()); }
  p.el(g, t, 330, 1830, 1.05, { cara: k.expresion("esperanza", "llora", va), pose: k.poseFrente("abajo", "brazos abiertos", su(tr(t, T0, Tabr))), giro: 0.45, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
