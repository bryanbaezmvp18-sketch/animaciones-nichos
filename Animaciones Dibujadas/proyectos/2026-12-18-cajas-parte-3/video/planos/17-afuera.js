// «Había salvado a todos… pero jamás volvería a casa.» Fuera, solo, de cara a la muralla cerrada; arriba la barrera
// azul protege la ciudad. En «jamás» la cámara se aleja hasta que él es un puntito frente al muro.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(14).inicio;
export const entrada = "fundido";
const T0 = m.f(14).inicio, Tj = m.f(14).t("jamas"), Tfin = m.f(15).inicio;
const MUR = m.muralla({ abierta: 0 });
const PIEDRAS = []; m.escombros(PIEDRAS, { centro: [-20, 0, 30], n: 12, radio: 8, semilla: 41, tam: 2.5 }); m.escombros(PIEDRAS, { centro: [25, 0, 40], n: 12, radio: 8, semilla: 42, tam: 2.5 });
export function dibuja(g, t) {
  const l = MUR.concat(PIEDRAS);
  const gira = k.suave(k.tramo(t, T0 + 0.3, T0 + 1.2));
  m.prota(l, { pos: [0, 0, 18], rumbo: Math.PI * (1 - gira), cara: "triste", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, cab: [0, 0.2] } });
  const aleja = k.suave(k.tramo(t, Tj - 0.2, Tfin));
  const c = k.mira([1.5 + 6 * aleja, 5.2 + 40 * aleja, 25.5 + 70 * aleja], [0, 4.6 + 20 * aleja, 18 - 18 * aleja]);
  k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, horizonte: "#1a2a4a" }, suelo: { y: 0, color: "#2e2a26" }, niebla: [80, 700], t });
  const q = k.punto3d(c, [0, 200, -10]); if (q) k.brillo(g, q.x, q.y, 1800, "100,190,255", 0.45);
  k.atmosfera(g, t, 0, 0, { n: 50, color: "190,200,230", al: 0.5, sube: -20, semilla: 13 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.85, color: "rgba(40,80,160,0.1)" });
}
