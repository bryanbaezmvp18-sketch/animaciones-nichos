import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Frente a una pared con el retrato del presidente (el retrato y el bigote son 2D): él, de espaldas, levanta el marcador.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300] });
  E.hemi.intensity = 1.3;
  E.pon(k.cuarto({ ancho: 30, fondo: 20, alto: 14, pared: "#f6ecd2", piso: "madera" }));
  E.pon(k.bloque(30, 1.2, 0.3, k.mat("#c9a47a"), 0, 4, -9.7));
  k.luz(E, { pos: [0, 10, 0], color: "#fff2dc", fuerza: 90, alcance: 30 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const D = v.frase(11).t("dibujé"), Pr = v.frase(11).t("presidente");
  return (t) => {
    b.poner({ brillo: 1 });
    const sube = k.suave(k.tramo(t, desde, D));
    yo.poner({ pos: [2.2, 0, -5.5], rumbo: Math.PI + 0.25, pose: { ...k.POSE_QUIETA, bd: [0.3 + 2.2 * sube + 0.12 * Math.sin(t * 12) * k.tramo(t, D, Pr), -0.2], cab: [0.2, -0.35 * sube, 0] }, cara: "sonrisa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [3.0, 5.2, 7.5 - 0.8 * u], mira: [0.4, 8.0, -9.8], fov: 50 }, { t, mano: 0.25 });
  };
}
