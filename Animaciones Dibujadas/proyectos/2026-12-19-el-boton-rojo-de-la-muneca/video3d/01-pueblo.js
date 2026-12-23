import * as k from "kit3d";
import * as m from "./mundo3d.js";
// Hook: la cámara baja sobre el pueblo alegre; todos pasean con su botón rojo brillando.
export default function ({ hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  E.sombraEn([0, 0, 8], 50);
  const cam = k.ruta([[0, { pos: [34, 70, 96], mira: [0, 0, 0], fov: 54 }], [hasta + 0.1, { pos: [5.5, 4.6, 11], mira: [0, 3.2, 0], fov: 50 }]]);
  return (t) => {
    P.gente.mover(t); P.botones.forEach((q, i) => q.poner({ brillo: 0.5 + 0.5 * Math.max(0, Math.sin(t * 4 + i)) }));
    yo.poner({ pos: [0, 0, 0], rumbo: 0.2, pose: k.poseRespira(t), cara: "feliz", parpadeo: k.parpadeo(t, 2) }); b.poner({ brillo: 0.8 });
    k.camara(E, cam(t), { t, mano: 0.25 });
  };
}
