// «De repente, todas las alarmas de la ciudad comenzaron a sonar.» La ciudad de noche desde el aire; en «alarmas» todo
// se tiñe de rojo y en cada azotea gira una luz roja de alarma.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(12).inicio;
export const entrada = "barrido";
const F = m.f(12), T0 = F.inicio, Ta = F.t("alarmas"), Tfin = m.f(13).inicio;
export const alarma = Ta;
const C = m.ciudad({ semilla: 3, radio: 6, noche: 1, faros: true });
const cam = k.ruta([[T0, { pos: [-30, 110, 120], mira: [0, 20, -40] }], [Tfin, { pos: [-10, 70, 60], mira: [0, 30, -60] }]]);
export function dibuja(g, t) {
  const l = C.cajas.slice();
  const u = k.tramo(t, Ta - 0.05, Ta + 0.25);
  for (const P of C.faroles) k.caja(l, { pos: P, tam: [2, 2, 2], color: u > 0 ? "#ff2020" : "#552222", emite: u > 0 ? 1 : 0, sombra: false });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: m.mezCielo(k.CIELOS.noche, k.CIELOS.alarma, u), suelo: { y: 0, color: "#3a3f4a" }, niebla: [200, 1200], t });
  if (u > 0) C.faroles.forEach((P, i) => { const fase = Math.sin(t * 9 + i); m.brilloEn(g, c, P, 22 + 10 * fase, "255,40,30", u * (0.55 + 0.45 * fase)); });
  if (u > 0) { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(255,0,0,${0.35 * u * (0.7 + 0.3 * Math.sin(t * 9))})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  m.acabado(g, t, { bloom: 0.45, vineta: 0.7 });
}
