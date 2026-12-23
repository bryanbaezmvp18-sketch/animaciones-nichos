import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const SOL = (g, x, y, r, al = 1) => { k.brillo(g, x, y, r * 4, "255,214,150", 0.8 * al); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,250,225,${al})`); gr.addColorStop(1, `rgba(255,190,90,${0.9 * al})`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
const ROTULO = (g, txt, x, y, tam, al, col = "#fff4dc") => { if (al <= 0) return; g.save(); g.globalAlpha *= al; g.font = `900 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,190,90,0.9)"; g.shadowBlur = 40; g.fillStyle = col; const e = 0.85 + 0.15 * al; g.translate(x, y); g.scale(e, e); g.fillText(txt, 0, 0); g.restore(); };
const ELLA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#d07a5a", chaqueta2: "#9a5038", claro: "#f2a888", pelo: "#2a1a12" } };
const EL = { tipo: "hombre", ropa: { chaqueta: "#4a6a8a", chaqueta2: "#30485e", claro: "#7a9ab8" } };
// «Bendice mi hogar, protege a mis hijos,» Zoom: una casita con la luz encendida; baja del cielo un haz dorado que la cubre, y delante aparecen los hijos con una cúpula de luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tfin = f(5).t("cuida");
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.0, z1: 1.06, oscuro: 0.3 });
  const b = ap(t, T0, f(5).t("hogar") + 0.2), h = ap(t, f(5).t("protege") - 0.2, f(5).t("hijos") + 0.1);
  k.rayosLuz(g, t, 540, -100, Math.PI / 2, 600, 1600, 0.6 * b);
  p.zoomEn(g, 540, 1300, mz(1.15, 0.9, h), () => p.casita(g, 540, 1450, 1.6, 0.4 + 0.6 * b));
  g.save(); g.globalAlpha *= h;
  p.quien(g, t, { tipo: "nino" }, 400, 1820, 0.9, { cara: "feliz", pose: "saluda", semilla: 3 });
  p.quien(g, t, { tipo: "nina" }, 680, 1820, 0.9, { cara: "sonrie", pose: "mano al pecho", semilla: 4 });
  p.cupula(g, t, 540, 1820, 420 * h, h);
  g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
