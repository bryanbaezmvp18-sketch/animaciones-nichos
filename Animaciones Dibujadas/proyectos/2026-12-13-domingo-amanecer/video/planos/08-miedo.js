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
// «Señor, hoy no quiero comenzar el día con miedo,» Barrido hacia abajo: una mujer en la puerta de su casa; afuera llueve y unas nubes negras se le vienen encima con «miedo».
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido-abajo";
const T0 = f(4).inicio, Tfin = f(4).t("sino");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.06, z1: 1.12, oscuro: 0.35 });
  p.lluvia(g, t, 0.8);
  const mi = ap(t, f(4).t("con") - 0.2, f(4).t("miedo") + 0.15);
  p.nubeOscura(g, t, 300, mz(500, 760, mi), 220, 0.5 + 0.5 * mi);
  p.nubeOscura(g, t, 800, mz(460, 700, mi), 240, 0.5 + 0.5 * mi);
  p.quien(g, t, ELLA, 540, 1820, 1.15, { cara: k.expresion("preocupada", "triste", mi), pose: k.poseFrente("abajo", "se abraza", mi) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
