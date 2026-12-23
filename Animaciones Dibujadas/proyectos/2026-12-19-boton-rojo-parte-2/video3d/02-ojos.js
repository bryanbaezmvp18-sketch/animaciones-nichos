import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de una fila de gente congelada: el tiempo vuelve, giran la cabeza hacia él y sus ojos se encienden de rojo uno a uno.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.35 } });
  const P = m.pueblo(E, { gente: 10, semilla: 6, libre: 60 }); P.gente.mover(0);
  const T = m.turba(E, { n: 10, semilla: 7, filas: 2 });
  const f = v.frase(2), N = f.t("normalidad"), I = f.t("iluminaron");
  E.sombraEn([0, 0, -3], 20);
  return (t) => {
    T.gente.forEach((g, i) => {
      const gira = k.suave(k.tramo(t, N + i * 0.05, N + 0.35 + i * 0.05));
      g.p.poner({ pos: [g.dx * 0.9, 0, -2 + g.dz * 0.8], rumbo: (1 - gira) * (i % 2 ? 1.2 : -1.2), pose: { ...k.POSE_QUIETA, cab: [0, 0.05, 0] }, cara: t > I ? "decidido" : "normal", ojosRojos: t > I + 0.07 * i });
    });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-3 + 5 * u, 5, 6.5 - 2 * u], mira: [0, 4.6, -3], fov: 46 }, { t, mano: 0.3, golpes: [I] });
  };
}
