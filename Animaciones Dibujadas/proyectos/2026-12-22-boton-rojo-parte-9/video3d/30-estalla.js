import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La pared revienta y entra el Jugador 2 entre luz verde.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 0.8, n0: 40, n1: 160 }), S = m.salonLuna(E, { foto: false });
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P;
  k.luz(E, { pos: [-1, 6, -2], color: "#9dffcb", fuerza: 70, alcance: 14 }); const I = v.frase(15).t("pared") + 0.02, D = m.trozos(E, { en: I, centro: [-2, 5, -9], n: 190, colores: ["#6a5590", "#5a3340", "#3a2c40", "#8a78b8"], fuerza: 24, tam: 0.7, caja: [6, 5, 0.6], dir: [0, 0.35, 0.5] }), L = k.luz(E, { pos: [-2, 5, -10], color: "#4cff9a", fuerza: 0, alcance: 40 }); k.particulas(E, "humo", { centro: [-2, 5, -10], caja: [12, 9, 4], n: 60, tam: 6, inicio: I, color: "#5a8a78" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); D(t); S.pared.visible = t < I; S.verde(t < I ? 1 : 0); L.intensity = t > I ? 260 : 0; J.capa(t, 2); j.poner({ visible: t > I, pos: [-2, 0, -10 + 3 * q], rumbo: 0.1, pose: { ...k.poseAnda(t * 7, 0.8), bi: [0.3, 0.5], bd: [0.3, 0.5] }, cara: "enojado" });
    const s = k.entra(k.tramo(t, I, I + 0.6)); yo.poner({ pos: [2.4 + s, 0.8 * Math.sin(s * 3.1), 0 + 2 * s], rumbo: Math.PI * 0.8 - 2 * s, pose: { ...k.POSE_QUIETA, bi: [2, 0.6], bd: [1.8, 0.6], tronco: -0.2 }, cara: "grita", boca: 0.8 }); lu.poner({ pos: [-3.6 - s, 0.6 * Math.sin(s * 3.1), 1 + 2 * s], rumbo: 0.6, pose: { ...k.POSE_QUIETA, bi: [2, 0.6], bd: [2, 0.6] }, cara: "grita", boca: 0.8 });
    k.camara(E, { pos: [2.5 - 3.5 * u, 1.8 + 1.6 * u, 12 + 1.5 * u], mira: [-1, 4.6, -8], fov: 58, giro: 0.14 - 0.2 * u }, { t, mano: 0.7, golpes: [I, I + 0.2], fuerza: 1.5 });
  };
}
