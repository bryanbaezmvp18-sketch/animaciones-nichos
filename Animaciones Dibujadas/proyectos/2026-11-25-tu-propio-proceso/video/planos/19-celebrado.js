import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Tu camino también merece ser celebrado. Amén.» Zoom al amanecer: abre los brazos feliz y cae confeti de colores.
// «AMÉN».
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tmer = f(11).t("merece"), Tcel = f(11).t("celebrado"), Tamen = f(12).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, FIN))), z: mz(1.15, 1.05, su(tr(t, T0, FIN))) };
  const u = su(tr(t, Tmer - 0.3, Tcel + 0.2));
  p.amanecer(g, t, c, 0.7 + 0.3 * u);
  p.conCam(g, c, (g) => k.figura(g, 540, 1730, { ...p.ELLA, cara: k.expresion("esperanza", "ríe", u), pose: k.poseFrente("manos al pecho", "brazos abiertos", u), t, esc: 1.1, luz: 1, semilla: 13 }));
  p.confeti(g, t, 0, 0, 1080, 1920, su(tr(t, Tcel - 0.2, Tcel + 0.4)), Tcel);
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
