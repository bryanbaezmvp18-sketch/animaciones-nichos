import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Las fachadas de cerca: los listones de cada ventana apuntan al suelo; abajo pasa la gente cabizbaja.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "dia", niebla: [200, 1200], post: { bloom: 0.3, vineta: 0.45, calidez: 0.6 } });
  const B = m.barrio(E, { gente: 30, semilla: 5 });
  m.despejar(B, (x, z) => x < -5 && x > -11 && z > 10 && z < 60);
  const S = v.frase(3).t("suelo");
  E.sombraEn([-10, 0, 36], 30);
  return (t) => {
    B.gente.mover(t);
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3)), baja = k.suave(k.tramo(t, S - 0.6, S + 0.3));
    k.camara(E, { pos: [-1.5, 7.5 - 3.5 * baja, 48 - 12 * u], mira: [-12.5, 5.5 - 4 * baja, 38 - 12 * u], fov: 50 }, { t, mano: 0.3 });
  };
}
