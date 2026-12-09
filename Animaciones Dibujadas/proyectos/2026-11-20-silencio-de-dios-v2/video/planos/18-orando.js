import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «Sigue orando, sigue confiando…» Corte a sus manos juntas: salen palabras de luz otra vez, despacio, y se apagan
// antes del corte.
const f10 = v.frase(10), T0 = f10.inicio, Tor = f10.t("orando"), Tfin = v.frase(11).inicio;
export const desde = (vv) => vv.frase(10).inicio;
const S = medidas(k.postura("arrodillada"));
const PAL = ["gracias", "confío en ti", "sigo aquí", "en tus manos"].map((texto, i) => ({ texto, t0: Tor - 0.25 + i * 0.32, dx: [-60, 50, -20, 40][i] }));
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: S.manoA[0] - 20, y: mz(S.manoA[1] - 20, S.manoA[1] - 140, u), z: mz(2.4, 2.0, u) }; };
export function dibuja(g, t) {
  const c = cam(t);
  escenaCuarto(g, t, c, { reloj: 6, largo: 0.28, oscuro: 0.2, extra(g, s) {
    for (const p of PAL) {
      const a = t - p.t0;
      if (a <= 0) continue;
      const y = s.manoA[1] - 60 - a * 150, sy = 960 + (y - c.y) * c.z;
      m.palabraLuz(g, p.texto, s.manoA[0] + p.dx * su(tr(a, 0, 1)), y, 34 / c.z * 1.6, su(tr(a, 0, 0.4)) * (1 - su(tr(t, Tfin - 0.55, Tfin - 0.2))) * su(tr(sy, 480, 600)));
    }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
