import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y esas cosas que todavía no he podido resolver.» Barrido hacia abajo: en la mesa del comedor, de noche, rodeado de cuentas y papeles, se toma la cabeza; las preguntas le dan vueltas.
export const desde = (vv) => vv.frase(2).t("esas");
export const entrada = "barrido-abajo";
const T0 = f(2).t("esas"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.2 });
  const s = p.el(g, t, 540, 1760, 1.15, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 4 });
  g.fillStyle = "#5a3a22"; g.fillRect(-100, 1500, 1280, 40); g.fillStyle = "#3a2414"; g.fillRect(-100, 1540, 1280, 400);
  [[260, 1470, -0.2], [380, 1480, 0.15], [760, 1470, 0.3], [860, 1485, -0.1]].forEach(([x, y, r], i) => k.objeto(g, "carta", x, y, 0.8, { rot: r, al: su(tr(t, T0 + i * 0.15, T0 + i * 0.15 + 0.3)) }));
  k.objeto(g, "monedas", 660, 1490, 0.7);
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 40, tr(t, f(2).t("cosas"), f(2).t("resolver")), ["pregunta", "dinero", "reloj", "pregunta"], { oscuro: 1, radio: 300 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
