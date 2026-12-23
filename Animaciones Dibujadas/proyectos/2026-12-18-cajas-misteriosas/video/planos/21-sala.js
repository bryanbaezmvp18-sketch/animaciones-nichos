// «Había miles de ciudades como la nuestra, controladas desde una gigantesca sala.» Una sala oscura gigantesca: filas
// y filas de mesas, cada una con una ciudad en miniatura iluminada; al fondo, pantallas azules. La cámara sube y lo
// enseña todo en «miles».
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(18).inicio;
export const entrada = "zoom";
const F = m.f(18), T0 = F.inicio, Tm = F.t("miles"), Tfin = m.f(19).inicio;
const L = m.sala();
const cam = k.ruta([[T0, { pos: [6, 9, 30], mira: [0, 5, 0] }], [Tm + 0.4, { pos: [20, 45, 60], mira: [0, 4, -60] }], [Tfin, { pos: [34, 70, 70], mira: [0, 10, -90] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  m.prota(l, { pos: [3, 0, 16], rumbo: Math.PI - 0.3, cara: "susto" });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: { y: 0, color: "#0b111c", rejilla: 10, colorRejilla: "rgba(60,160,255,0.25)", radioRejilla: 260 }, niebla: [120, 420] });
  m.MESAS.forEach(([x, , z]) => m.brilloEn(g, c, [x, 5, z], 20, "60,170,255", 0.25));
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
