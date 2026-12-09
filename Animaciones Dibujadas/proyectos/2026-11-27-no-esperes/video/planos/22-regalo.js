import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Porque uno de los regalos más hermosos que Dios nos da…» Destello: un regalo se abre y de dentro sale una luz cálida con
// la foto de su familia.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Treg = f(11).t("regalos"), Tfin = f(11).t("tener");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const ab = su(tr(t, Treg, Treg + 0.8));
  zoomEn(g, 540, 1200, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    k.brillo(g, 540, 1200, 700, "255,214,150", ab);
    g.save(); g.globalAlpha = ab; g.translate(540, mz(1300, 1020, ab)); g.fillStyle = "#6a4428"; g.fillRect(-190, -150, 380, 300); g.save(); g.beginPath(); g.rect(-170, -130, 340, 260); g.clip(); g.fillStyle = "#f6c890"; g.fillRect(-170, -130, 340, 260);
    [[p.PAPA, -100], [p.MAMA, 100], [p.ELLA, -10]].forEach(([P, x], i) => k.figura(g, x, 130, { ...P, cara: "feliz", t, esc: 0.28, sombra: false, semilla: i }));
    k.figura(g, 50, 130, { ...p.HIJA, cara: "ríe", t, esc: 0.28, sombra: false });
    g.restore(); g.restore();
    p.regalo(g, 540, 1500, 2.2 * (1 - 0.3 * ab), 0);
    g.save(); g.translate(540, 1350 - ab * 260); g.rotate(-ab * 0.6); g.fillStyle = "#ef6a55"; g.fillRect(-150, -26, 300, 52); g.restore();
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
