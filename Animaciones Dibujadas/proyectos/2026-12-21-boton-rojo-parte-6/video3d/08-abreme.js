import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Al otro lado: ella pegada a la puerta, sonriendo, con los ojos encendidos.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.25, luna: 0.2 }), ma = k.personaje(E, m.ROPA.madre), f = v.frase(8);
  E.pon(k.cuarto({ ancho: 7, fondo: 34, alto: 10, pared: "#5a6072", piso: "madera", techo: true, ventana: false }));
  k.luz(E, { pos: [0, 8.5, -11], color: "#7fa0ff", fuerza: 40, alcance: 18 }); k.luz(E, { pos: [0.8, 2.6, 2.6], color: "#ff3020", fuerza: 7, alcance: 9 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    ma.poner({ pos: [0, 0, -0.4 + 0.7 * u], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [2.5, 0.1], cab: [0, 0.05, -0.45 * k.suave(k.tramo(t, desde, hasta))] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin), ojosRojos: true, parpadeo: 1 });
    k.camara(E, { pos: [0.5, 4.5, 5.4 - 0.7 * u], mira: [0, 3.9, 0], fov: 50 }, { t, mano: 0.4 });
  };
}
