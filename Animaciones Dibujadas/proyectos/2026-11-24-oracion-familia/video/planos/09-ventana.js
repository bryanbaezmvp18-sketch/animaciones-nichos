import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Dales salud, paz…» Barrido al cuadro de la ventana: la abuela en su mecedora; en «salud» entra el sol y se endereza;
// en «paz» cierra los ojos tranquila y las flores se abren.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tsal = f(6).t("salud"), Tpaz = f(6).t("paz"), Tfin = f(6).t("fuerzas");
export function dibuja(g, t) {
  const c = { x: mz(540, 560, su(tr(t, T0, Tfin))), y: mz(1180, 1220, su(tr(t, T0, Tfin))), z: mz(1.0, 1.12, su(tr(t, T0, Tfin))) };
  p.ventanaAbuela(g, t, c, { sol: su(tr(t, Tsal - 0.2, Tsal + 0.6)), paz: su(tr(t, Tpaz - 0.1, Tpaz + 0.5)) });
  k.palabraAnimada(g, "SALUD", 540, 680, t, Tsal - 0.05, { tam: 110 });
  k.palabraAnimada(g, "PAZ", 540, 1700, t, Tpaz - 0.05, { tam: 120 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
