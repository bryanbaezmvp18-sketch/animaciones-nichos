import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «¡Es viernes!» Desde el fotograma 0 las hojas del calendario pasan volando (LUNES, MARTES, MIÉRCOLES, JUEVES) y cae
// VIERNES con un golpe, brillando.
export const desde = () => 0;
export const entrada = "corte";
const DIAS = ["LUNES", "MARTES", "MIÉRCOLES", "JUEVES"], Tvi = f(1).t("viernes"), Tfin = f(1).t("y");
export function dibuja(g, t) {
  const z = k.golpeZoom(t, Tvi + 0.1, 0.08);
  p.zoomEn(g, 540, 1150, z, () => {
    p.fondo(g, "sala-atardecer", t, 0, Tfin, { oscuro: 0.4, z0: 1.15, z1: 1.2 });
    const brillo = su(tr(t, Tvi, Tvi + 0.4));
    p.calendario(g, t, 540, 1150, 1.6, { mes: "VIERNES", dia: "5", brillo });
    DIAS.forEach((d, i) => {
      const a = tr(t, i * 0.09, i * 0.09 + 0.3);
      if (a >= 1) return;
      g.save(); g.translate(540 + 900 * a * a * (i % 2 ? -1 : 1), 1150 - 700 * a); g.rotate((i % 2 ? -1 : 1) * 1.2 * a); g.translate(-540, -1150);
      p.calendario(g, t, 540, 1150, 1.6, { mes: DIAS[3 - i], dia: String(4 - i) });
      g.restore();
    });
  });
  p.confeti(g, t, 0, 600, 1080, 1300, su(tr(t, Tvi + 0.1, Tvi + 0.3)), Tvi + 0.1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
