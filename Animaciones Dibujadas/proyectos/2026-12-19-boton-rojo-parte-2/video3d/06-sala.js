import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Al otro lado: una sala gigante y blanca llena de servidores con lucecitas; la cámara sube y descubre la pantalla enorme.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.1 } });
  E.hemi.intensity = 1.4;
  const S = m.salaPC(E), yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    S.latir(t);
    yo.poner({ pos: [0, 0, 16], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, cab: [0, -0.35, 0] }, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [2.5, 3 + 7 * u, 24 + 2 * u], mira: [0, 5 + 3 * u, -10], fov: 55 }, { t, mano: 0.2 });
  };
}
