import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Perdóname por las veces que estuve demasiado ocupado para llamarlos,» Barrido a la oficina de noche: él teclea sin
// parar; el celular suena con «Mamá» y en «llamarlos» la cámara se acerca al celular: él lo aparta.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Toc = f(5).t("ocupado"), Tll = f(5).t("llamarlos"), Tfin = f(5).t("abrazos") - 0.16;
export function dibuja(g, t) {
  const u = su(tr(t, Tll - 0.5, Tll + 0.4));
  p.zoomEn(g, 760, 1500, mz(1, 1.55, u), () => {
    p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.05, z1: 1.1, oscuro: 0.2 });
    p.el(g, t, 360, 1900, 1.1, { postura: "sentada", silla: false, cara: k.expresion("cansada", "preocupada", su(tr(t, Toc, Tll))), pose: "sostiene", giro: 0.3, semilla: 2 });
    p.escritorio(g, 1560);
    p.laptop(g, t, 380, 1560, 1.1);
    const sacude = t > Toc - 0.3 && t < Tfin - 0.3 ? Math.sin(t * 50) * 4 : 0;
    p.celularGrande(g, t, 790 + sacude, 1470, 0.26, t > Tll + 0.5 ? "perdida" : "llamada", su(tr(t, Tll, Tll + 0.4)), "Mamá");
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
