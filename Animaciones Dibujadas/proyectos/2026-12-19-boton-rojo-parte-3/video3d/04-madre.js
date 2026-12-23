import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de su madre sonriendo… y por un segundo sus ojos brillan de rojo.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E); C.reloj(5);
  const ma = k.personaje(E, m.ROPA.madre);
  const Br = v.frase(3).t("brillaron");
  return (t) => {
    const rojo = t > Br - 0.05 && t < Br + 0.9;
    ma.poner({ pos: [-5, 0, -4.5], rumbo: 0.5, pose: { ...k.POSE_QUIETA, cab: [0.05 * Math.sin(t * 2), 0.03, 0] }, cara: rojo ? "sospecha" : "sonrisa", ojosRojos: rojo });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-2.4 - 0.3 * u, 4.9, 0.4 - 1.6 * u], mira: [-5, 4.85, -4.5], fov: 40 }, { t, mano: 0.25, golpes: [Br] });
  };
}
