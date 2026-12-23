// «Los ciudadanos celebraban su libertad…» La gente salta con los brazos en alto, llueve confeti; en «hasta» el cielo
// empieza a oscurecerse.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(8).inicio;
export const entrada = "zoom";
const F = m.f(8), T0 = F.inicio, Th = F.t("hasta");
const C = m.ciudad({ semilla: 3, radio: 4 });
const r = k.azar(9), gente = Array.from({ length: 42 }, (_, i) => ({ x: -15 + (i % 7) * 5 + (r() - 0.5) * 1.5 + (Math.floor(i / 7) % 2) * 2.2, z: 6 - Math.floor(i / 7) * 4.5 + (r() - 0.5) * 2, ropa: [k.ROPAS.rico, k.ROPAS.comun, k.ROPAS.pobre, k.ROPAS.rica, k.ROPAS.comun2, k.ROPAS.pobre2, k.ROPAS.medico][i % 7], f: r() * 6 }));
const conf = Array.from({ length: 140 }, () => [(r() - 0.5) * 50, r() * 20, -24 + r() * 32, r() * 6, ["#ff5a5a", "#ffd45a", "#5ad1ff", "#9bff6a", "#d58cff"][Math.floor(r() * 5)]]);
export function dibuja(g, t) {
  const l = C.cajas.slice();
  const oscuro = k.tramo(t, Th - 0.1, m.f(8).t("criatura"));
  gente.forEach((p, i) => {
    const salto = Math.abs(Math.sin(t * 6 + p.f)) * (1 - oscuro);
    k.muneco(l, { pos: [p.x, salto * 1.2, p.z], rumbo: 0.2 * Math.sin(i), ropa: p.ropa, cara: oscuro > 0.4 ? "preocupada" : "feliz", parpadeo: m.parpadeo(t, i), pose: k.poseBrazosArriba(1 - oscuro * 0.8, t * 6 + p.f) });
  });
  for (const [x, y0, z, o, col] of conf) { const y = 22 - (((t - T0) * 5 + o * 3) % 24); k.caja(l, { pos: [x, y, z], M: k.mulM(k.rotY(o + t * 4), k.rotX(o)), tam: [0.6, 0.6, 0.06], color: col, sombra: false, borde: false }); }
  const c = k.ruta([[T0, { pos: [0, 6, 20], mira: [0, 5, 0] }], [Th + 0.3, { pos: [0, 4, 16], mira: [0, 9, -10] }]])(t);
  k.pinta3d(g, c, l, { cielo: m.mezCielo(k.CIELOS.dia, k.CIELOS.noche, oscuro * 0.8), suelo: { y: 0, color: "#b7a88e", rejilla: 4 }, niebla: [200, 900] });
  m.acabado(g, t);
}
