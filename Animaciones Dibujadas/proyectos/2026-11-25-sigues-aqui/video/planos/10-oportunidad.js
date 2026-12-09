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
// «…pero tienes algo muy valioso: una nueva oportunidad para seguir adelante.» Destello al amanecer: una puerta llena de
// luz; en «oportunidad» se abre y ella, sorprendida, sonríe.
export const desde = (vv) => vv.frase(5).t("pero");
export const entrada = "destello";
const T0 = f(5).t("pero"), Tval = f(5).t("valioso"), Topo = f(5).t("oportunidad"), Tsig = f(5).t("seguir"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, Tfin))), z: mz(1.15, 1.3, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.7);
  p.conCam(g, c, (g) => {
    const ab = su(tr(t, Topo - 0.3, Topo + 0.8));
    pu.puerta(g, 640, 1660, 300, 620, { abre: ab, luz: 0.6 + 0.4 * ab, t });
    k.brillo(g, 640, 1350, 600, "255,214,150", 0.7 * ab);
    k.figura(g, 330, 1700, { ...p.ELLA, cara: k.expresion(k.expresion("cansada", "sorpresa", su(tr(t, Tval - 0.2, Tval + 0.3))), "feliz", su(tr(t, Topo, Tsig))), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Tsig - 0.2, Tsig + 0.5))), giro: 0.5, t, esc: 0.95, luz: ab, semilla: 11 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
