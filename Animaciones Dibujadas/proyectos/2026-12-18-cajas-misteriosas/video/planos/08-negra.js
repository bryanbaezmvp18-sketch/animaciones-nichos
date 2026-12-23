// «Sin embargo, mi caja era diferente… Era completamente negra.» El protagonista en su cuarto, de frente, preocupado;
// la cámara baja de su cara a la caja que sostiene: negra, con un humo oscuro que la rodea.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(6).inicio;
export const entrada = "destello";
const F6 = m.f(6), T0 = F6.inicio, Tn = F6.t("negra"), Tfin = m.f(7).inicio;
const L = m.cuarto();
const P = [2, 0, 1];
const cam = k.ruta([[T0, { pos: [2.6, 5.4, 6.2], mira: [2, 5.0, 1] }], [F6.t("era#2") - 0.1, { pos: [2.4, 5.0, 7.4], mira: [2, 4.4, 1] }], [Tn + 0.1, { pos: [2.3, 3.8, 7.6], mira: [2, 3.0, 1] }], [Tfin, { pos: [2.2, 3.6, 7.0], mira: [2, 3.0, 1] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  m.prota(l, { pos: P, cara: t < Tn ? "preocupada" : "miedo", parpadeo: m.parpadeo(t, 7), pose: k.poseSostiene(1.0), mira: [0, 0.6] });
  m.cajaEnManos(l, { pos: P, material: "negra", lado: 1.6 });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.interior, suelo: { y: 0, color: "#b98a5a", rejilla: 2 }, niebla: [60, 200] });
  const p = k.punto3d(c, [P[0], 3.4, P[2] + 1.55]);
  const u = k.tramo(t, Tn - 0.2, Tn + 0.6);
  if (p && u > 0) {
    g.save(); g.globalCompositeOperation = "multiply";
    const gr = g.createRadialGradient(p.x, p.y, 100, p.x, p.y, 900); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, `rgba(40,20,70,${0.85 * u})`);
    g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); g.restore();
    k.atmosfera(g, t, 0, 0, { n: 50, color: "120,60,200", al: 0.7 * u, sube: 40, semilla: 4 });
  }
  m.acabado(g, t, { vineta: 0.6 + 0.2 * u });
}
