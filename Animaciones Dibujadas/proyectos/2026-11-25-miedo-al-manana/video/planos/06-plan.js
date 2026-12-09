import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…o de que las cosas no salgan como esperas.» Barrido: sostiene su plan dibujado en un papel; en «salgan» el papel se
// rompe en dos y empieza a llover.
export const desde = (vv) => vv.frase(2).t("o");
export const entrada = "barrido";
const T0 = f(2).t("o"), Tsal = f(2).t("salgan"), Tesp = f(2).t("esperas"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  oscuro(g, "#1c1c2a", "#08080e");
  const z = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  const s = p.ella(g, t, 540, 900, 1.9, { cara: k.expresion("esperanza", k.expresion("sorpresa", "triste", su(tr(t, Tsal + 0.3, Tesp + 0.3))), su(tr(t, Tsal - 0.2, Tsal + 0.1))), pose: "sostiene", semilla: 6 });
  p.plan(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 120, 1.3, tr(t, Tsal, Tsal + 0.7));
  g.restore();
  p.lluvia(g, t, su(tr(t, Tesp - 0.3, Tfin)));
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
