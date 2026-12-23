import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Mira su muñeca: no hay ningún botón.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = k.personaje(E, m.ROPA.paciente), b = m.boton(yo); yo.cab.visible = false; const w0 = m.brazoAlFrente(yo, { pos: [4, 0, 7], t: desde, acerca: 0.2 }), I = desde + 0.55; k.rafaga(E, { en: I, centro: [w0[0], w0[1] + 0.3, w0[2]], n: 60, color: "#ff8a7a", fuerza: 5 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    b.grupo.visible = t < I && Math.sin(t * 60) > -0.4; S.tick(t); const w = m.brazoAlFrente(yo, { pos: [4, 0, 7], t, acerca: 0.2 });
    k.camara(E, { pos: [w[0] + 3.6 - 1.3 * u, w[1] + 2 - 0.7 * u, w[2] + 2.8], mira: [w[0] + 0.2, w[1] + 0.15, w[2]], fov: 48, giro: 0.1 - 0.1 * u }, { t, mano: 0.2 });
  };
}
