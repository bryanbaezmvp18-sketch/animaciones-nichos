import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Tres… dos… uno: la mano baja del todo y presiona el botón.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const cam = (t, w, u, o = {}) => k.camara(E, { pos: [w[0] + 2.6 - 0.3 * u, w[1] + 0.9, w[2] + 2.2 - 0.3 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.35, ...o });
  for (const q of P.gente.gente) q.p.objeto.visible = false;
  const f = v.frase(4), ns = [f.t("Tres"), f.t("dos"), f.t("uno")], Pr = f.t("presioné");
  return (t) => {
    const a = 0.55 + 0.45 * k.entra(k.tramo(t, ns[2], Pr));
    const w = m.brazoAlFrente(yo, { t, acerca: a, tiembla: t < Pr ? 0.8 : 0 });
    let p = 0; for (const n of ns) p = Math.max(p, k.pulso(t, n, 0.3));
    b.poner({ brillo: 0.8 + 2 * p + (t > Pr ? 2 : 0), hundido: k.tramo(t, Pr, Pr + 0.08) });
    cam(t, w, k.muySuave(k.tramo(t, desde, hasta + 0.2)), { golpes: [...ns, Pr], fuerza: 0.35 });
  };
}
