import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «¡Llegamos a diciembre!» Fotograma 0: la hoja del calendario cae y aparece DICIEMBRE, con luces de Navidad y confeti.
export const desde = 0;
const T0 = 0, Tdic = f(1).t("diciembre"), Tfin = f(1).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2030", "#0e0810");
  k.luzCalida(g, 540, 1100, 900, 0.5);
  p.luces(g, t, 380, su(tr(t, 0, 0.4)));
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const cae = su(tr(t, 0.1, Tdic + 0.2));
    p.calendario(g, t, 540, 1150, 1.5, { mes: "DICIEMBRE", brillo: cae });
    g.save(); g.translate(540 + cae * 300, 1150 + cae * cae * 1200); g.rotate(cae * 1.2); g.translate(-540, -1150); p.calendario(g, t, 540, 1150, 1.5, { mes: "NOVIEMBRE", al: 1 - cae }); g.restore();
  });
  p.confeti(g, t, 0, 0, 1080, 1920, su(tr(t, Tdic, Tdic + 0.3)), Tdic);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
