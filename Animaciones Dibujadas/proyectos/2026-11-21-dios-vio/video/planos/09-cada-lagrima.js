import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Él conoce cada lágrima que derramaste a escondidas» Corte: sus lágrimas suben brillando hacia la luz de la
// ventana, una por una.
export const desde = "el";
export const entrada = "zoom";
const T0 = f(5).inicio, Tlag = f(5).t("lagrima"), Ty = f(5).t("y");
const S = p.medidas(k.postura("encorvada"));
const cam = (t) => { const u = su(tr(t, T0, Ty)); return { x: mz(S.cabeza[0] + 120, S.cabeza[0] + 220, u), y: mz(S.cabeza[1] + 40, S.cabeza[1] - 160, u), z: mz(1.9, 1.6, u) }; };
const az = k.azar(9);
const GOTAS = Array.from({ length: 10 }, (_, i) => ({ t0: Tlag - 0.2 + i * 0.16, dx: (az() - 0.5) * 90, v: 300 + az() * 200 }));
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCuarto(g, t, c, { P: k.postura("encorvada"), luna: 0.72, rayos: 0.5, extra(g, s) {
    for (const d of GOTAS) {
      const a = t - d.t0;
      if (a <= 0) continue;
      const x = s.ojo[0] + d.dx * Math.min(1, a) + Math.sin(t * 2 + d.t0) * 10, y = s.ojo[1] + 10 - a * d.v;
      const al = su(tr(a, 0, 0.2)) * (1 - su(tr(a, 1.4, 2.2)));
      g.fillStyle = `rgba(230,240,255,${al})`; g.beginPath(); g.ellipse(x, y, 6, 9, 0, 0, Math.PI * 2); g.fill();
      k.brillo(g, x, y, 60, "255,226,170", al * 0.9);
    }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
