import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Tú sabes cuánto los extraño,» Barrido al primer plano: mira la foto de sus padres y le cae una lágrima.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Text = f(4).t("extrano"), Tfin = f(4).t("quisiera") - 0.3;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.5, z0: 1.15, z1: 1.2 });
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 2.0, { cara: k.expresion("triste", "llora", su(tr(t, Text - 0.2, Text + 0.4))), pose: "sostiene", semilla: 7 });
    p.fotoPadres(g, t, medio(s)[0], medio(s)[1] - 40, 0.75, 0.3);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
