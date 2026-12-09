import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…puede darte fuerzas para enfrentar el mañana.» Barrido al amanecer: ella de pie, firme, con la luz en la cara;
// «FUERZAS»; en «mañana» sale el sol detrás.
export const desde = (vv) => vv.frase(7).t("fuerzas");
export const entrada = "barrido";
const T0 = f(7).t("fuerzas"), Tenf = f(7).t("enfrentar"), Tman = f(7).t("manana"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1300, 1250, su(tr(t, T0, Tfin))), z: mz(1.15, 1.25, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.5 + 0.5 * su(tr(t, Tman - 0.3, Tfin)));
  p.conCam(g, c, (g) => k.figura(g, 540, 1720, { ...p.ELLA, cara: "esperanza", pose: k.poseFrente("abajo", "manos al pecho", su(tr(t, Tenf - 0.3, Tenf + 0.3))), t, esc: 1.1, luz: 1, semilla: 8 }));
  k.palabraAnimada(g, "FUERZAS", 540, 700, t, T0 + 0.05, { tam: 120 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.4 });
}
