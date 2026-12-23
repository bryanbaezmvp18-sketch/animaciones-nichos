import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La gente de la ciudad aparece en fila dentro de la sala, quieta y con los ojos rojos: todos eran IA.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.1 } });
  E.hemi.intensity = 1.4;
  const S = m.salaPC(E), T = m.turba(E, { n: 14, semilla: 13, filas: 2 });
  const D = v.frase(9).t("demás");
  return (t) => {
    S.latir(t);
    T.gente.forEach((g, i) => {
      const a = k.tramo(t, desde + i * 0.06, desde + 0.3 + i * 0.06);
      g.p.poner({ pos: [g.dx * 1.1, 0, -4 + g.dz * 1.2], rumbo: 0, pose: k.POSE_QUIETA, cara: "normal", ojosRojos: t > D, visible: a > 0 });
      g.p.objeto.scale.setScalar(Math.max(0.001, k.suave(a)));
    });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-6 + 12 * u, 5.5, 9], mira: [-1 + 2 * u, 4.2, -5], fov: 50 }, { t, mano: 0.2 });
  };
}
