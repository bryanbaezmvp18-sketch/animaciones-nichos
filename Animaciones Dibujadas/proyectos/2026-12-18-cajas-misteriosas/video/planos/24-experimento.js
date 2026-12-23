// «Experimento número uno. Sujeto consciente».» La pantalla de cerca: su cara y, encima, el mensaje en rojo que
// parpadea: EXPERIMENTO 001 — SUJETO CONSCIENTE. Un silencio, latidos.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(21).inicio;
export const entrada = "zoom";
const F = m.f(21), T0 = F.inicio, Ts = F.t("sujeto"), Tfin = m.f(22).inicio;
export const latidos = [T0 + 0.2, T0 + 0.9, Ts + 0.1, Ts + 0.8];
export function dibuja(g, t) {
  const z = 1 + 0.15 * k.suave(k.tramo(t, T0, Tfin));
  const cam = k.mira([0, 4.85, 6.4 / z], [0, 4.8, 0]);
  const cara = m.retrato("prota-grande", t, (q) => m.prota(q, { cara: "normal", parpadeo: m.parpadeo(t, 8) }), { cielo: "#0b2338", cam });
  g.drawImage(cara, 0, 0);
  g.fillStyle = "rgba(40,150,255,0.12)"; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "rgba(0,0,0,0.2)"; for (let y = 0; y < 1920; y += 6) g.fillRect(0, y, 1080, 2);
  const parp = 0.75 + 0.25 * Math.sign(Math.sin(t * 10));
  g.save(); g.textAlign = "center"; g.textBaseline = "middle";
  const u1 = k.tramo(t, T0, T0 + 0.15), u2 = k.tramo(t, Ts, Ts + 0.15);
  g.fillStyle = `rgba(200,0,0,${0.75 * u1})`; g.fillRect(90, 330, 900, 200);
  g.font = "900 92px Figtree"; g.fillStyle = `rgba(255,255,255,${u1 * parp})`; g.fillText("EXPERIMENTO 001", 540, 430);
  if (u2 > 0) { g.fillStyle = `rgba(200,0,0,${0.75 * u2})`; g.fillRect(140, 560, 800, 130); g.font = "900 70px Figtree"; g.fillStyle = `rgba(255,255,255,${u2 * parp})`; g.fillText("SUJETO CONSCIENTE", 540, 625); }
  g.restore();
  for (const L of latidos) { const p = k.pulso(t, L, 0.08); if (p > 0.01) { g.fillStyle = `rgba(255,0,0,${0.18 * p})`; g.fillRect(0, 0, 1080, 1920); } }
  m.acabado(g, t, { bloom: 0.35, vineta: 0.85 });
}
