import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El alcalde se hunde con la puerta de la muralla y cae de rodillas, derrotado; sus guardias sueltan las lanzas.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", niebla: [200, 1200], post: { bloom: 0.7, vineta: 0.45, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 0 });
  // ya no quedan más muros que la puerta sur y sus dos vecinos
  for (const s of C.muralla.tramos) { const d = Math.abs(Math.atan2(Math.sin(s.a), Math.cos(s.a))); if (d > 0.12) s.g.visible = false; }
  const puerta = C.muralla.tramos.filter((s) => Math.abs(Math.atan2(Math.sin(s.a), Math.cos(s.a))) <= 0.12);
  const al = k.personaje(E, m.ROPA.alcalde);
  const gs = [-5, 5].map((x) => ({ g: k.personaje(E, m.ROPA.guardia), x }));
  const f = v.frase(15), Pe = f.t("perdió");
  k.particulas(E, "polvo", { centro: [0, 10, 78], caja: [30, 20, 8], n: 260, color: "#ffe0a0" });
  k.particulas(E, "brillos", { centro: [0, 20, 78], caja: [30, 30, 8], n: 120 });
  E.sombraEn([0, 20, 80], 30);
  return (t) => {
    const u = k.sale(k.tramo(t, desde, hasta + 0.2)), y = -m.ALTO_M * 1.0 * u;
    for (const s of puerta) { s.g.position.y = y; }
    C.muralla.piedra.emissiveIntensity = C.muralla.oscura.emissiveIntensity = 0.25 + 0.08 * Math.sin(t * 8);
    const rod = k.entra(k.tramo(t, Pe - 0.2, Pe + 0.3));
    al.poner({ pos: [0, 34 + y, 78.5], rumbo: 0, pose: k.mezPose(k.poseManosCabeza(1), k.poseRodillas(1), rod), cara: rod > 0.5 ? "triste" : "susto", parpadeo: k.parpadeo(t, 2) });
    for (const { g, x } of gs) g.poner({ pos: [x, 34 + y, Math.sqrt(78 * 78 - x * x) + 0.3], rumbo: 0, pose: k.poseManosCabeza(1), cara: "miedo" });
    k.camara(E, { pos: [5, 37 + y * 0.8, 92], mira: [0, 36 + y, 78.5], fov: 48 }, { t, golpes: [desde + 0.1], fuerza: 0.4, mano: 0.8 });
  };
}
