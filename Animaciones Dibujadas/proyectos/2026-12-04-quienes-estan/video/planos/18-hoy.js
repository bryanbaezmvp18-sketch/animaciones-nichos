import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «dame la oportunidad de hacerlo hoy.» Destello: llega a la casa de sus papás con un regalo, nevando; su mamá abre los
// brazos y lo abraza en «hoy».
export const desde = (vv) => vv.frase(8).t("dame");
export const entrada = "destello";
const T0 = f(8).t("dame"), Tho = f(8).t("hoy"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  const u = su(tr(t, Tho - 0.5, Tho + 0.2));
  if (u < 1) { g.save(); g.globalAlpha = 1 - u; Q(g, t, p.MAMI, 760, 1850, 1.0, { cara: "sorpresa", pose: "brazos abiertos", giro: -0.4, semilla: 5 }); const s = p.el(g, t, 330, 1860, 1.05, { cara: "sonrie", pose: "sostiene", giro: 0.45, semilla: 2 }); const [mx, my] = p.medio(s); p.regalo(g, mx, my, 1.2, 0); g.restore(); }
  if (u > 0) { g.save(); g.globalAlpha = u; k.abrazoLado(g, t, { ...p.EL }, { ...p.MAMI }, 540, 1860, 1.05, { caraA: "paz", caraB: "llora", juntos: 1, luz: 0.5 }); g.restore(); }
  p.nieve(g, t, 0.6, 50);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
