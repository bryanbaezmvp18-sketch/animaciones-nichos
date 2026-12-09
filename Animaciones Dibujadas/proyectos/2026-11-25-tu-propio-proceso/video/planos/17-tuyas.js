import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…podrías estar olvidando las tuyas.» Destello a su propia sala, de día: su hija corre a abrazarla, la luz entra, y
// ella descubre que también está rodeada de bendiciones.
export const desde = (vv) => vv.frase(9).t("podrias");
export const entrada = "destello";
const T0 = f(9).t("podrias"), Tolv = f(9).t("olvidando"), Ttuy = f(9).t("tuyas"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1220, z: mz(1.05, 1.15, su(tr(t, T0, Tfin))) };
  const u = su(tr(t, Ttuy - 0.3, Ttuy + 0.5));
  p.salaDia(g, t, c, 0.5 + 0.5 * u);
  p.conCam(g, c, (g) => {
    k.figura(g, mz(860, 680, su(tr(t, T0, Ttuy))), 1700, { tipo: "nina", cara: "ríe", pose: "brazos abiertos", giro: -0.3, t, esc: 0.9, semilla: 3 });
    k.figura(g, 420, 1680, { ...p.ELLA, cara: k.expresion("sorpresa", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), giro: 0.3, t, esc: 1.05, luz: u, semilla: 11 });
    p.corazonesSuben(g, t, 560, 1300, tr(t, Ttuy - 0.2, Tfin + 0.4));
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.3 });
}
