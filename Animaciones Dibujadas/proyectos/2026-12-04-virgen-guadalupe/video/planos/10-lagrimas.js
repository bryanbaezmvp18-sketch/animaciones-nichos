import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «esas lágrimas que nadie más ha visto.» Zoom a su cara: llora; una lágrima cae despacio y, al caer, brilla con una luz
// dorada que alguien sí vio.
export const desde = (vv) => vv.frase(3).t("esas");
export const entrada = "zoom";
const T0 = f(3).t("esas"), Tla = f(3).t("lagrimas"), Tvi = f(3).t("visto"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.45, tinte: "80,100,170", tinteAl: 0.4, z0: 1.4, z1: 1.45 });
  const s = p.elCara(g, t, 540, 900, 2.6, { cara: "llora", pose: "abajo", semilla: 2 });
  const c = tr(t, Tla, Tvi + 0.3), ox = s.ojos[0][0], oy = s.ojos[0][1];
  if (c > 0) {
    const y = oy + 40 + c * c * 900;
    k.brillo(g, ox, y, 160, "255,214,150", 0.5 + 0.5 * su(tr(t, Tvi - 0.4, Tvi + 0.2)));
    g.fillStyle = "rgba(220,240,255,0.95)"; g.beginPath(); g.ellipse(ox, y, 14, 20, 0, 0, 7); g.fill();
  }
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
