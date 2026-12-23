// «El alcalde apareció en las pantallas gigantes y anunció:» La cámara sube por el rascacielos hasta su pantalla
// gigante: en «apareció» se enciende con la cara del alcalde, serio y autoritario, en rojo.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(13).inicio;
export const entrada = "barrido-v";
const F = m.f(13), T0 = F.inicio, Tap = F.t("aparecio"), Tfin = m.f(14).inicio;
const C = m.ciudad({ semilla: 3, radio: 6, noche: 1, faros: true });
const S = m.PANTALLA;
const cam = k.ruta([[T0, { pos: [12, 22, -30], mira: [-24, 48, -40] }], [Tfin, { pos: [16, 58, -40], mira: [-24, 58, -40] }]]);
const estatica = (g) => { g.fillStyle = "#151820"; g.fillRect(0, 0, 100, 100); };
export function dibuja(g, t) {
  const l = C.cajas.slice();
  const on = k.tramo(t, Tap - 0.05, Tap + 0.2);
  const cara = m.retrato("alcalde", t, (q) => m.alcalde(q, { cara: t > F.t("anuncio") ? "grita" : "enojado", parpadeo: m.parpadeo(t, 5) }), { cielo: "#3a0a10" });
  k.caja(l, { pos: [-24.6, S.pos[1], S.pos[2]], M: k.rotY(Math.PI / 2), tam: [S.ancho, S.alto, 0.6], color: "#111111", emite: 1, deco: { frente: on > 0 ? m.enPantalla(cara, { y0: 560, alto: 700, tinte: "rgba(255,40,40,0.15)" }) : estatica }, sombra: false });
  for (const P of C.faroles) k.caja(l, { pos: P, tam: [2, 2, 2], color: "#ff2020", emite: 1, sombra: false });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.alarma, suelo: { y: 0, color: "#3a3f4a" }, niebla: [200, 1200] });
  m.brilloEn(g, c, [-22, S.pos[1], S.pos[2]], 40, "255,80,70", 0.35 * on);
  C.faroles.forEach((P, i) => { const fase = Math.sin(t * 9 + i); m.brilloEn(g, c, P, 22 + 10 * fase, "255,40,30", 0.55 + 0.45 * fase); });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.7 });
}
