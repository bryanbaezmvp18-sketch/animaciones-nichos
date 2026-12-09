import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Dios nos permite seguir abrazando.» Destello: él abraza a su esposa y su hija; la cámara se acerca despacio.
export const desde = (vv) => vv.frase(11).t("dios");
export const entrada = "destello";
const T0 = f(11).t("dios"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1400, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, {});
    p.arbol(g, t, 880, 1600, 0.75, 1);
    k.abrazoLado(g, t, { ...p.EL }, { ...p.ESPOSA }, 500, 1850, 1.0, { caraA: "paz", caraB: "paz", juntos: 1, luz: 0.6 });
    Q(g, t, p.HIJA, 500, 1880, 0.85, { cara: "ríe", pose: "brazos abiertos", semilla: 19 });
  });
  p.corazonesSuben(g, t, 540, 1150, tr(t, T0 + 0.6, Tfin + 0.6));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
