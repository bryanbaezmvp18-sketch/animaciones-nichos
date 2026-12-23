// «Pero existía una regla que nadie podía romper:» En la plaza, un monumento gigantesco de piedra con una caja
// encadenada y un candado rojo; dos guardias lo vigilan. La cámara sube por el monumento.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(3).inicio;
export const entrada = "destello";
const F3 = m.f(3), T0 = F3.inicio, T1 = F3.t("estaba");
const L = [];
const tabla = (g) => { g.fillStyle = "#3a3f4a"; g.font = "900 13px Figtree"; g.textAlign = "center"; g.fillText("LA REGLA", 50, 22); g.font = "800 9px Figtree"; g.fillText("NO ABRIR", 50, 34); g.fillText("ANTES DE", 50, 44); g.font = "900 20px Figtree"; g.fillStyle = "#c8202b"; g.fillText("18", 50, 62); };
k.caja(L, { pos: [0, 1.5, -8], tam: [26, 3, 18], color: "#8e939e" });
k.caja(L, { pos: [0, 22, -12], tam: [18, 38, 4], color: "#a7acb6", deco: { frente: tabla } });
k.cajaDestino(L, { pos: [0, 3, -4], lado: 7, material: "plata" });
for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.caja(L, { pos: [s * 2.6, 6.8 - i * 0.6 + 0.3, -0.4 + i * 0.05], M: k.rotZ(s * 0.6), tam: [0.6, 0.35, 0.35], color: "#c9ced8" });
k.caja(L, { pos: [0, 5.6, -0.3], tam: [1.8, 1.6, 0.6], color: "#d42a2a", emite: 0.4 });
const cam = k.ruta([[T0, { pos: [2, 4, 20], mira: [0, 6, -4] }], [T1 + 0.2, { pos: [-3, 14, 26], mira: [0, 18, -10] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  for (const s of [-1, 1]) k.muneco(l, { pos: [s * 10, 3, -2], rumbo: s * -0.2, ropa: k.ROPAS.guardia, cara: "enojado", parpadeo: m.parpadeo(t, s + 3) });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.tarde, suelo: { y: 0, color: "#b7a88e", rejilla: 5 }, niebla: [100, 500] });
  m.brilloEn(g, c, [0, 5.6, 0], 5, "255,80,70", 0.5 + 0.5 * k.pulso(t, F3.t("romper"), 0.25));
  m.acabado(g, t, { color: "rgba(255,150,80,0.2)" });
}
