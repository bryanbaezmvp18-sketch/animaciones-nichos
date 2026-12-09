import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «…y has librado batallas que nadie conoce.» Destello: una tormenta sobre ella, el viento la empuja; la gente pasa por
// delante sin mirarla.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "destello";
const T0 = f(3).t("y"), Tbat = f(3).t("batallas"), Tnad = f(3).t("nadie"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1c28", "#06060a");
  zoomEn(g, 540, 1300, mz(1.05, 1.12, su(tr(t, T0, Tfin))), () => {
    p.gentePasa(g, t, 1640, 0.6);
    const s = k.figura(g, 540, 1760, { ...p.ELLA, cara: { enojo: 0.6, triste: 0.3, sonrisa: -0.2, cierra: 0.3 }, pose: "se abraza", giro: Math.sin(t * 7) * 0.08, t, esc: 1.15, semilla: 7 });
    p.nubeOscura(g, t, s.cabeza[0], s.cabeza[1] - 300, 260, su(tr(t, T0, T0 + 0.4)), Math.max(0, 1 - Math.abs(t - Tbat) / 0.1));
    g.save(); g.translate(0, 120); p.gentePasa(g, t + 3, 1760, su(tr(t, Tnad - 0.4, Tnad)));  g.restore();
  });
  p.viento(g, t, 1);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
