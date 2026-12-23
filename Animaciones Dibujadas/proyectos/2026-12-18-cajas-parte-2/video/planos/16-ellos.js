// «…pero también a ellos.» Él, aterrorizado, de frente; detrás la ciudad de noche, la criatura gigante, y en «ellos»
// se encienden muchos más pares de ojos rojos por todo el cielo. Fundido a negro.
import * as k from "#kit";
import * as m from "../mundo.js";
import { v } from "#voz";
export const desde = (vv) => vv.frase(10).t("pero");
export const entrada = "barrido";
const T0 = m.f(10).t("pero"), Te = m.f(10).t("ellos"), Tfin = v.duracion;
export const final = Te;
const C = m.ciudad({ semilla: 3, radio: 5, noche: 1 });
const NUB = []; m.nubesBloque(NUB, { centro: [0, 200, -330], n: 22, ancho: 340, color: "#2c2f40" });
const CIELO = { ...k.CIELOS.noche, arriba: "#07030c", horizonte: "#3a1424", niebla: "#22101a" };
const r = k.azar(33), ojos = Array.from({ length: 22 }, () => [(r() - 0.5) * 1000, 120 + r() * 520, 0.5 + r() * 0.8, r()]);
export function dibuja(g, t) {
  const fondo = C.cajas.concat(NUB);
  m.criatura(fondo, { pos: [-10, 200, -380], esc: 9, t, boca: 0.3 });
  const z = 1 + 0.12 * k.suave(k.tramo(t, T0, Tfin));
  const c = k.mira([0, 4.8, 8.4 / z], [0, 6.0, 0]);
  k.pinta3d(g, c, fondo, { cielo: CIELO, suelo: { y: 0, color: "#3a3f4a", rejilla: 4 }, niebla: [40, 700], t });
  for (const s of [-1, 1]) m.brilloEn(g, c, [-10 + s * 2.4 * 9, 209, -339], 50, "255,40,20", 1);
  const u = k.tramo(t, Te - 0.3, Te + 0.4);
  ojos.forEach(([x, y, s, f]) => { const a = u * k.tramo(t, Te - 0.3 + f * 0.6, Te + f * 0.6); if (a <= 0) return; for (const d of [-1, 1]) { g.fillStyle = `rgba(255,40,20,${a})`; g.fillRect(540 + x + d * 22 * s - 10 * s, y, 20 * s, 9 * s); k.brillo(g, 540 + x + d * 22 * s, y + 4 * s, 90 * s, "255,40,20", a * 0.7); } });
  const l = [];
  m.prota(l, { pos: [0, 0, 0], cara: "miedo", parpadeo: 0, pose: { ...k.POSE_QUIETA, bi: [0.4, 0.3], bd: [0.4, 0.3] } });
  k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false, luces: [{ pos: [0, 9, -3], color: [255, 40, 30], radio: 10, fuerza: 0.4 + 0.6 * u }] });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.8 });
  const negro = k.tramo(t, Tfin - 0.7, Tfin - 0.05);
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
