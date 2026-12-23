// «Por fin has regresado, hermano.» La criatura se inclina hacia él y habla (la boca se mueve con las palabras). En
// «hermano», primer plano de él: sus ojos se encienden de rojo, como los de ellos. Fundido a negro.
import * as k from "#kit";
import * as m from "../mundo.js";
import { v } from "#voz";
export const desde = (vv) => vv.frase(16).inicio;
export const entrada = "zoom";
const F = m.f(16), T0 = F.inicio, Th = F.t("hermano"), Tfin = v.duracion;
export const final = Th;
const PIEDRAS = []; m.escombros(PIEDRAS, { centro: [-12, 0, 14], n: 10, radio: 6, semilla: 45, tam: 2 });
const habla = (t) => (t < Th + 0.5 ? Math.max(0, Math.sin((t - T0) * 18)) * 0.7 : 0);
export function dibuja(g, t) {
  if (t < Th - 0.05) {
    const l = PIEDRAS.slice();
    const pie = [0, 0, 22];
    m.monstruo(l, { pie, esc: 1.1, t, rumbo: Math.PI, boca: habla(t), inclina: 1 });
    m.prota(l, { pos: [0.5, 0, 4], rumbo: 0, cara: "miedo", pose: { ...k.POSE_QUIETA, cab: [0, -0.6] } });
    const c = k.mira([-3, 3.2, -3.5 - 1.5 * k.tramo(t, T0, Th)], [0, 28, 20]);
    k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, horizonte: "#2a1424" }, suelo: { y: 0, color: "#2e2a26" }, niebla: [30, 160], t });
    m.ojosMonstruo(pie, 1.1, Math.PI).forEach((o) => m.brilloEn(g, c, [o[0], o[1] - 2, o[2] - 3], 6, "255,40,20", 1));
    k.atmosfera(g, t, 0, 0, { n: 60, color: "170,170,200", al: 0.6, sube: 10, semilla: 15 });
    m.acabado(g, t, { bloom: 0.45, vineta: 0.85 });
  } else {
    const l = [];
    m.prota(l, { pos: [0, 0, 0], cara: "susto", parpadeo: 0 });
    const c = k.mira([0, 4.85, 4.6 - 0.8 * k.tramo(t, Th, Tfin)], [0, 4.7, 0]);
    g.fillStyle = "#0a0608"; g.fillRect(0, 0, 1080, 1920);
    k.brillo(g, 540, 700, 1800, "255,40,30", 0.25);
    k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false, luces: [{ pos: [0, 6, 4], color: [200, 120, 140], radio: 8, fuerza: 0.6 }] });
    const enc = k.tramo(t, Th + 0.25, Th + 0.6);
    for (const s of [-1, 1]) { const p = k.punto3d(c, [s * 0.28, 4.72, 0.64]); if (p) { k.brillo(g, p.x, p.y, 160, "255,30,20", enc); k.brillo(g, p.x, p.y, 50, "255,220,200", enc); } }
    m.acabado(g, t, { bloom: 0.5, vineta: 0.9 });
  }
  const negro = k.tramo(t, Tfin - 0.6, Tfin - 0.05);
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
