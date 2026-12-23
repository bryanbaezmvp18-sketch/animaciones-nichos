import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La gente de la plaza se mira el botón y se encoge de hombros.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 14, semilla: 6 });
  const pts = [[-3.6, -4], [0, -5.4], [3.6, -4]];
  const G = k.multitud(E, { puntos: pts, mira: [0, 17], semilla: 9 });
  const bs = G.gente.map((g) => m.boton(g.p));
  G.gente.forEach((g, i) => { g.cara = ["sospecha", "sorpresa", "sospecha"][i]; g.pose = (t) => { const e = Math.max(0, Math.sin((t + i * 0.5) * 3)); return { ...k.POSE_QUIETA, bi: [1.35, -0.25], bd: [0.3, 0.6 + 0.5 * e], cab: [0.25 * Math.sin(t * 2 + i), 0.5, 0.15 * e] }; }; });
  E.sombraEn([0, 0, -4], 20);
  return (t) => {
    P.gente.mover(t); G.mover(t); bs.forEach((q) => q.poner({ brillo: 0.9 }));
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.5 - u, 5.2, 5.5 - 2 * u], mira: [0, 3.6, -5], fov: 50 }, { t, mano: 0.3 });
  };
}
