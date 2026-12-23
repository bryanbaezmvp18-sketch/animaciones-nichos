import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Un señor camina, tropieza con la misma piedra y cae… y vuelve al principio, igualito, una y otra vez.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 4, libre: 13 });
  const sb = m.senorBucle(E, { pos: [-2, 0, 0], periodo: 1.05 });
  return (t) => {
    P.gente.mover(t); sb(t, desde);
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-0.5, 4.2, 13.5 - u], mira: [0.2, 2.8, 0], fov: 40 }, { t, mano: 0.25 });
  };
}
