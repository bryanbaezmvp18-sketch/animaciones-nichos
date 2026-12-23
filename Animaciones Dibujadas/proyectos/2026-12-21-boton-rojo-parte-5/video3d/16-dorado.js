import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Muy cerca: en la muñeca de la madre brilla un botón dorado.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.7 } }); E.hemi.intensity = 1.5;
  const C = m.cocina(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  const b = m.botonDorado(ma); ma.cab.visible = false; yo.poner({ visible: false }); C.plato.visible = false;
  const Do = v.frase(16).t("brillaba");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const w = m.brazoAlFrente(ma, { t, acerca: 0, pos: [-3, 0, 3.5] });
    b.poner({ brillo: 0.5 + (t > Do ? 0.7 + 0.5 * Math.sin((t - Do) * 8) : 0) });
    k.camara(E, { pos: [w[0] + 2.7 - 0.5 * u, w[1] + 1, w[2] + 2.3 - 0.5 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.3, golpes: [Do] });
  };
}
