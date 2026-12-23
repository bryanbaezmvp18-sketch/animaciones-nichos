import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// En el espejo, encima de su cabeza, aparece flotando un letrero amarillo: «NIVEL 2».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.4 } });
  E.hemi.intensity = 1.3;
  const yo = k.personaje(E, m.ROPA.prota), re = k.personaje(E, m.ROPA.prota);
  const B = m.banio(E, { reflejo: re });
  const N = v.frase(6).t("letrero");
  yo.cab.visible = false;
  return (t) => {
    const l = k.suave(k.tramo(t, N, N + 0.35));
    B.poner(yo, { pos: [0, 0, B.Z + 2.6], pose: { ...k.POSE_QUIETA, cab: [0, -0.25 * l, 0] }, cara: t > N ? "susto" : "sorpresa", letrero: l, t });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.3, 6.6, B.Z + 7.5 - 1 * u], mira: [0, 6.6 + 0.5 * l, B.Z - 3], fov: 44 }, { t, mano: 0.25, golpes: [N] });
  };
}
