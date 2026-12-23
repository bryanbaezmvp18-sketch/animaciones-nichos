import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Toda la plaza se detiene a la vez y gira la cabeza hacia él, con los ojos rojos.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.35 } });
  const P = m.pueblo(E, { gente: 34, semilla: 4, libre: 6 });
  const yo = k.personaje(E, m.ROPA.prota);
  const De = v.frase(14).t("detuvo"), Mi = v.frase(14).t("miró");
  return (t) => {
    P.gente.mover(Math.min(t, De));
    const g = k.suave(k.tramo(t, Mi - 0.1, Mi + 0.2));
    for (const q of P.gente.gente) {
      const o = q.p.objeto; if (!o.visible) continue;
      const hacia = Math.atan2(-o.position.x, -o.position.z);
      if (t > De) { o.rotation.y = o.rotation.y + (hacia - o.rotation.y) * g; q.p.poner({ ojosRojos: t > Mi + 0.1, cara: t > Mi ? "decidido" : "normal" }); }
    }
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0.5 * k.suave(k.tramo(t, Mi, Mi + 0.4)), 0, 0] }, cara: "miedo" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [1.2, 5.2, 8 - 1.5 * u], mira: [0, 4.4, -6], fov: 54 }, { t, mano: 0.3, golpes: [Mi] });
  };
}
