// La ciudad al atardecer: tráfico, gente corriendo, la cámara vuela entre los edificios.
import * as k from "kit3d";
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "atardecer", niebla: [140, 800], post: { bloom: 0.5 } });
  const C = k.ciudad(E, { semilla: 5, gente: 40 });
  const corredores = k.multitud(E, { n: 14, zona: [C.paso / 2 - 4, -30, C.paso / 2 + 4, 10], rumbo: 0, semilla: 9, animo: "quieto" });
  return (t) => {
    const u = k.tramo(t, desde - 0.4, hasta + 0.4);
    for (const g of corredores.gente) g.p.poner({ pos: [g.pos[0], 0, g.pos[2] + t * 7 - 50], rumbo: 0, pose: k.poseCorre(t * 12 + g.fase), cara: "susto" });
    k.camara(E, { pos: [C.paso / 2 + 8 - u * 6, 26 - u * 16, 40 - u * 10], mira: [C.paso / 2, 3, -10 + u * 10], fov: 55 }, { t, mano: 0.6 });
  };
}
