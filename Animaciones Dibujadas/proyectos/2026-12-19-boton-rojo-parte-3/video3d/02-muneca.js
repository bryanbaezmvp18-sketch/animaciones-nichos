import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primerísimo plano de su muñeca: el botón rojo sigue ahí, brillando.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E); C.reloj(5);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const cam = (t, w, u, o = {}) => k.camara(E, { pos: [w[0] + 2.6 - 0.3 * u, w[1] + 0.9, w[2] + 2.2 - 0.3 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.45, ...o });
  const B = v.frase(1).t("botón");
  return (t) => {
    const w = m.brazoAlFrente(yo, { t, acerca: 0.1 });
    b.poner({ brillo: 0.7 + 0.6 * Math.max(0, Math.sin((t - B) * 9)) * (t > B ? 1 : 0) });
    cam(t, w, k.muySuave(k.tramo(t, desde, hasta + 0.2)), { golpes: [B] });
  };
}
