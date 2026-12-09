import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «…pero dejaron una parte de su corazón en casa.» Barrido al primer plano: mira la foto de su familia; su corazón brilla
// y la mitad se queda allá.
export const desde = (vv) => vv.frase(1).t("pero");
export const entrada = "barrido";
const T0 = f(1).t("pero"), Tcor = f(1).t("corazon"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.45, z0: 1.1, z1: 1.15 });
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 2.0, { cara: k.expresion("triste", "llora", su(tr(t, Tcor - 0.3, Tfin))), pose: "sostiene", semilla: 3 });
    const [mx, my] = medio(s); g.save(); g.translate(mx, my - 90); g.fillStyle = "#6a4428"; g.fillRect(-90, -70, 180, 140); g.fillStyle = "#f6c890"; g.fillRect(-76, -56, 152, 112);
    [[p.MAMA, -40], [p.ESPOSA, 6], [p.HIJA, 44]].forEach(([P, x], i) => k.figura(g, x, 56, { ...P, cara: "sonrie", t, esc: 0.13, sombra: false, semilla: i }));
    g.restore();
    const u = su(tr(t, Tcor - 0.2, Tcor + 0.4));
    p.corazonLuz(g, s.pecho[0] - 10, s.pecho[1] - 10, 50, { grieta: u * 0.6, al: 1 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
