// «…hasta que una gigantesca criatura apareció entre las nubes.» Desde abajo, entre la gente que mira hacia arriba: el
// cielo oscuro, las nubes se abren y sale una criatura gigantesca de bloques con ojos rojos que brillan.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(8).t("hasta");
export const entrada = "barrido-v";
const F = m.f(8), T0 = F.t("hasta"), Tc = F.t("criatura"), Tfin = m.f(9).inicio;
export const trueno = T0 + 0.1, rugido = Tc + 0.3;
const C = m.ciudad({ semilla: 3, radio: 4 });
const NUB = []; m.nubesBloque(NUB, { centro: [0, 190, -330], n: 22, ancho: 320, color: "#3a3f52" });
export function dibuja(g, t) {
  const l = C.cajas.concat(NUB);
  const sale = k.entra(k.tramo(t, Tc - 0.5, Tc + 1.0));
  m.criatura(l, { pos: [0, 120 + 80 * sale, -380], esc: 9, t, boca: k.pulso(t, Tc + 0.6, 0.4) });
  [[-6, 4], [-2, 7], [3, 5], [7, 8], [0, 10]].forEach(([x, z], i) => k.muneco(l, { pos: [x, 0, z], rumbo: Math.PI + 0.3 * Math.sin(i), ropa: [k.ROPAS.comun, k.ROPAS.rica, k.ROPAS.pobre, k.ROPAS.rico, k.ROPAS.comun2][i], cara: "susto", pose: { ...k.POSE_QUIETA, cab: [0, -0.5] } }));
  const c = k.ruta([[T0, { pos: [0, 7, 32], mira: [0, 45, -100] }], [Tfin, { pos: [0, 6, 36], mira: [0, 65, -100] }]])(t);
  const rayo = k.pulso(t, T0 + 0.1, 0.06) + k.pulso(t, T0 + 0.3, 0.05);
  k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, arriba: "#0a0612", horizonte: "#2a1a30", niebla: "#1e1424" }, suelo: { y: 0, color: "#5a5448" }, niebla: [300, 900], t });
  for (const s of [-1, 1]) m.brilloEn(g, c, [s * 2.4 * 9, 120 + 80 * sale + 9, -380 + 41], 60, "255,40,20", sale);
  if (rayo > 0.02) { g.fillStyle = `rgba(220,220,255,${0.5 * rayo})`; g.fillRect(0, 0, 1080, 1920); }
  m.acabado(g, t, { bloom: 0.5, vineta: 0.8 });
}
export const desenfoque = (t) => 0.4 * k.pulso(t, Tc + 0.6, 0.3);
