import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él, de espaldas y pequeño, frente a la pantalla gigante, que escribe (2D encima).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.1 } });
  E.hemi.intensity = 1.4;
  const S = m.salaPC(E), yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    S.latir(t); S.pantalla.emissiveIntensity = 1 + 0.3 * Math.sin(t * 6);
    yo.poner({ pos: [0, 0, -16], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, cab: [0, -0.4, 0] } });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.5, 3.5, -4 - 4 * u], mira: [0, 8.5, -27], fov: 55 }, { t, mano: 0.2 });
  };
}
