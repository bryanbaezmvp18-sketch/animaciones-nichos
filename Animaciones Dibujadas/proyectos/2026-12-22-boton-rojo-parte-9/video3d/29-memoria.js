import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él se agarra la cabeza: los recuerdos salen en píxeles.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [2.5, 4.2, 2.5], color: "#ffc98a", fuerza: 46, alcance: 12 });
  k.particulas(E, "magia", { centro: [0, 6, -2], caja: [4, 4, 3], n: 170, colores: ["#4cff9a", "#bcd8e8", "#f28db2"] });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); yo.poner({ pos: [0, 0, -2], rumbo: 0.2, pose: { ...k.poseManosCabeza(k.suave(k.tramo(t, desde, desde + 0.3))), tronco: 0.15, cab: [0.12 * Math.sin(t * 22), 0.2, 0] }, cara: "grita", boca: 0.5 }); lu.poner({ pos: [-3.2, 0, -3.6], rumbo: 0.7, pose: { ...k.POSE_QUIETA, bd: [1.3, 0] }, cara: "llora" });
    const a = 0.7 - 1.3 * u; k.camara(E, { pos: [Math.sin(a) * 9.5, 5.4 - u, -2 + Math.cos(a) * 9.5], mira: [-0.4, 4.3, -2], fov: 50, giro: 0.1 * Math.sin(q * 6) }, { t, mano: 0.4 });
  };
}
