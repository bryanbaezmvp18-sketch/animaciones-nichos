import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// En el centro de la sala, bajo la luz, un pedestal con un botón rojo enorme: «SALIR DEL JUEGO». Él se acerca.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.2 } });
  E.hemi.intensity = 1.3;
  const S = m.salaPC(E), yo = k.personaje(E, m.ROPA.prota), Pd = m.pedestal(E, [0, 0, 0]);
  return (t) => {
    S.latir(t); Pd.poner({ brillo: 0.8 + 0.5 * Math.sin(t * 5) });
    const z = 10 - 4.5 * k.suave(k.tramo(t, desde, hasta));
    yo.poner({ pos: [0, 0, z], rumbo: Math.PI, pose: k.poseAnda(t * 8), cara: "decidido" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [4 - 2 * u, 4.5, -7 + 1.5 * u], mira: [0, 4.2, 3], fov: 52 }, { t, mano: 0.25 });
  };
}
