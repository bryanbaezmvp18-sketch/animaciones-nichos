import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El alcalde en su tribuna sobre la plaza, desde abajo, con la gente y sus cajas mirándolo.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [120, 800], post: { bloom: 0.6, vineta: 0.5 } });
  const C = m.ciudad(E, { noche: true, gente: 22, animo: "quieto", fuente: false });
  for (const g of C.gente.gente) { if (Math.abs(g.pos[0]) < 6 && g.pos[2] > -9) g.pos[0] = (g.pos[0] < 0 ? -1 : 1) * (6 + (g.fase % 1) * 4); g.rumbo = Math.atan2(0 - g.pos[0], -14 - g.pos[2]); }
  m.conCajas(C.gente);
  // la tribuna: un bloque negro con estandartes rojos
  const Z = -12, H = 7;
  E.pon(k.bloque(8, H, 6, k.mat("#1d1a22"), 0, H / 2, Z));
  E.pon(k.bloque(9, 0.6, 7, k.mat("#2a2530"), 0, H + 0.3, Z));
  for (const s of [-1, 1]) { E.pon(k.bloque(2.2, 6, 0.15, k.mat("#b3121e", { emite: 0.25 }), s * 2.6, H - 2.6, Z + 3.08)); E.pon(k.bloque(0.5, 0.5, 0.5, k.mat("#d4a017", { emite: 0.6 }), s * 2.6, H + 0.2, Z + 3.1)); }
  const al = k.personaje(E, m.ROPA.alcalde);
  const guardias = [-3.4, 3.4].map((x) => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); g.poner({ pos: [x, H + 0.6, Z], rumbo: 0, pose: k.poseSostiene(0.4), cara: "enojado" }); return g; });
  k.foco(E, { pos: [0, 2, 10], mira: [0, H + 3, Z], color: "#ff8a5a", fuerza: 120, angulo: 0.3 });
  k.particulas(E, "polvo", { centro: [0, 8, -4], caja: [30, 14, 20], color: "#ffb08a" });
  E.sombraEn([0, 0, -6], 30);
  const G = v.t("gobernaba");
  return (t) => {
    const u = k.tramo(t, desde - 0.3, hasta + 0.3), arr = k.entra(k.tramo(t, G - 0.3, G + 0.3));
    al.poner({ pos: [0, H + 0.6, Z], rumbo: 0, pose: k.mezPose(k.poseCruzado(), k.poseBrazosArriba(1, 0), arr), cara: arr > 0.5 ? "malvado" : "sospecha", parpadeo: k.parpadeo(t, 7) });
    C.gente.mover(t);
    k.camara(E, { pos: [Math.sin(u * 0.5 - 0.25) * 15, 2.6 + u * 1.2, Z + Math.cos(u * 0.5 - 0.25) * 15], mira: [0, H + 2.6, Z], fov: 50 }, { t, mano: 0.6 });
  };
}
