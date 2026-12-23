import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La falsa madre cruza el humo, vista desde el piso.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 1.2, n0: 40, n1: 120 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [4, 9, 0], color: "#ffb070", fuerza: 90, alcance: 26 });
  const ma = k.personaje(E, m.ROPA.madre), P = v.frase(2); k.particulas(E, "humo", { centro: [0, 2, -8], caja: [9, 5, 3], n: 70, color: "#5a4a50" }); C.abrir(1.05);
  k.luz(E, { pos: [0, 2, -1.5], color: "#ff4a30", fuerza: 30, alcance: 12 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.roja.intensity = 90; yo.poner({ visible: false });
    ma.poner({ pos: [0, 0, -10 + 4.6 * l], rumbo: 0, pose: { ...k.poseAnda(q * 7, 0.9), cab: [0, 0.12, 0.35 * Math.sin(q * 2.2)] }, cara: "sonrisa", ojosRojos: true });
    k.camara(E, { pos: [-2.8 + 2.4 * u, 1.0, 1.2 - 1.6 * u], mira: [0, 4.4, -7.5 + 2 * u], fov: 52, giro: -0.12 + 0.12 * u }, { t, mano: 0.4, golpes: [desde + 0.25, desde + 0.7, desde + 1.15], fuerza: 0.25 });
  };
}
