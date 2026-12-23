// «Los ricos recibían cajas doradas, los ciudadanos comunes... plateadas y los pobres... de madera.» Una calle con tres
// casas: la mansión con su familia y la caja dorada, la casa común con la plateada, la choza con la de madera. La
// cámara corre de una a otra en cada palabra.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(2).inicio;
export const entrada = "barrido";
const L = m.casas(), F2 = m.f(2);
const Tr = F2.t("ricos"), Tc = F2.t("ciudadanos"), Tp = F2.t("pobres"), Tfin = m.f(3).inicio;
const toma = (x) => ({ pos: [x + 3, 7.5, 21], mira: [x, 3.8, 0] });
const cam = k.ruta([[F2.inicio, toma(m.CASAS.rica - 6)], [Tr + 0.3, toma(m.CASAS.rica)], [Tc - 0.2, toma(m.CASAS.rica + 2)], [Tc + 0.35, toma(m.CASAS.comun)], [Tp - 0.2, toma(m.CASAS.comun + 2)], [Tp + 0.35, toma(m.CASAS.pobre)], [Tfin, toma(m.CASAS.pobre + 2)]]);
const familias = [
  { x: m.CASAS.rica, a: k.ROPAS.rico, b: k.ROPAS.rica, n: k.ROPAS.rico, mat: "oro", T: F2.t("doradas") },
  { x: m.CASAS.comun, a: k.ROPAS.comun, b: k.ROPAS.comun2, n: k.ROPAS.comun, mat: "plata", T: F2.t("plateadas") },
  { x: m.CASAS.pobre, a: k.ROPAS.pobre, b: k.ROPAS.pobre2, n: k.ROPAS.pobre, mat: "madera", T: F2.t("madera") },
];
export function dibuja(g, t) {
  const l = L.slice();
  familias.forEach((F, i) => {
    k.muneco(l, { pos: [F.x - 4.2, 0, 2], rumbo: 0.2, ropa: F.a, cara: i === 2 ? "triste" : "feliz", parpadeo: m.parpadeo(t, i * 3 + 1) });
    k.muneco(l, { pos: [F.x + 4.2, 0, 2], rumbo: -0.2, ropa: F.b, cara: i === 2 ? "preocupada" : "feliz", parpadeo: m.parpadeo(t, i * 3 + 2) });
    const sube = k.entra(k.tramo(t, F.T - 0.25, F.T + 0.2));
    k.muneco(l, { pos: [F.x, 0, 3.5], esc: 0.72, ropa: F.n, cara: i === 2 ? "normal" : "sorpresa", parpadeo: m.parpadeo(t, i * 3 + 3), pose: k.poseSostiene(1.0 + 0.4 * sube) });
    m.cajaEnManos(l, { pos: [F.x, 0, 3.5], esc: 0.72, material: F.mat, lado: 1.8, salto: 0.5 * sube });
  });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.dia, suelo: { y: 0, color: "#86b86a" }, niebla: [90, 600] });
  familias.forEach((F) => { const u = k.pulso(t, F.T + 0.05, 0.35); if (F.mat !== "madera") m.brilloEn(g, c, [F.x, 3.6, 5.6], 9, F.mat === "oro" ? "255,210,110" : "220,235,255", 0.35 + 0.65 * u); });
  m.acabado(g, t);
}
export const desenfoque = (t) => Math.max(k.pulso(t, Tc, 0.18), k.pulso(t, Tp, 0.18)) * 0.8;
