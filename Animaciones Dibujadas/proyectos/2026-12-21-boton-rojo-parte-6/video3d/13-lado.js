import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara se corre: a su lado, en lo negro, hay otra silueta que respira.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.8, luna: 0.1 }); m.bajoCama(E);
  const yo = m.acostado(E, m.ROPA.prota), ot = m.acostado(E, m.ROPA.sombra);
  k.luz(E, { pos: [-2.6, 1.7, 2.4], color: "#7fa6ff", fuerza: 26, alcance: 7 }); const R = v.frase(13).t("alguien"), Lo = k.luz(E, { pos: [3.4, 1.9, -4.2], color: "#5a7ad0", fuerza: 0, alcance: 6 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const r = k.suave(k.tramo(t, R - 0.6, R + 0.5)), re = 0.05 * Math.sin(t * 3.4); Lo.intensity = 26 * r;
    yo.poner({ pos: [-1.35, 0, -1], cab: [0.35 * k.tramo(t, R + 0.4, hasta), 0, 0], cara: "miedo" });
    ot.poner({ pos: [1.5, re, -2.2], giro: -0.25, cara: "normal", parpadeo: 1 });
    k.camara(E, { pos: [-1.5 + 1.4 * r, 1.25, 6.4], mira: [-1.4 + 1.45 * r, 0.4, -1.5], fov: 42 }, { t, mano: 0.35 });
  };
}
