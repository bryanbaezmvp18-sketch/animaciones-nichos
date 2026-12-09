// Una persona de maqueta (estilo Cine Nocturno), de perfil, con esqueleto: posturas con nombre que se mezclan sin
// tirones, y vida propia aunque esté quieta (respira, parpadea, la cabeza se mueve un poco). Guía: guia/ritmo.md.
//
//   const P = k.postura("sentada", "encorvada", u);        // mezcla dos posturas (u de 0 a 1)
//   const P2 = k.conVida(P, t, 3);                         // le suma la respiración (semilla 3)
//   const s = k.persona(g, x, y, P2, { esc: 1, mira: 1, t, triste: 0.6 });
//   // (x, y) es la cadera. Para ponerla de pie o de rodillas en el suelo: y = suelo - k.alturaCadera(P).
//   // s.cabeza, s.ojo, s.manoA (la de delante), s.manoB, s.pecho, s.pies...: dónde quedan, para pegarles cosas.
//
// Los ángulos van en radianes: 0 = hacia abajo, positivo = hacia delante (hacia donde mira).
import { mez, redondo } from "./base.js";

const L = { torso: 250, cuello: 34, cab: 58, brazo: 150, ante: 135, muslo: 205, pierna: 205 };
const dir = (a, l) => [Math.sin(a) * l, Math.cos(a) * l];
const sum = (p, d) => [p[0] + d[0], p[1] + d[1]];

const BASE = { torso: 0.02, cuello: 0.06, brazoA: 0.08, codoA: 0.12, brazoB: -0.06, codoB: 0.1, musloA: 0.04, rodillaA: -0.04, musloB: -0.05, rodillaB: -0.02 };
export const POSTURAS = {
  "de pie": {},
  "mira arriba": { cuello: -0.55, torso: -0.05 },
  sentada: { torso: 0.12, cuello: 0.15, brazoA: 0.55, codoA: 0.75, brazoB: 0.5, codoB: 0.7, musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 },
  encorvada: { torso: 0.55, cuello: 0.55, brazoA: 0.3, codoA: 1.0, brazoB: 0.25, codoB: 0.95, musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 },
  "cara en las manos": { torso: 0.62, cuello: 0.75, brazoA: 0.55, codoA: 2.45, brazoB: 0.5, codoB: 2.4, musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 },
  "sentada mira arriba": { torso: 0.05, cuello: -0.45, brazoA: 0.5, codoA: 0.7, brazoB: 0.45, codoB: 0.65, musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 },
  arrodillada: { torso: 0.08, cuello: 0.12, brazoA: 0.95, codoA: 1.75, brazoB: 0.9, codoB: 1.7, musloA: 0.02, rodillaA: -1.57, musloB: 0.06, rodillaB: -1.57 },
  "orando arriba": { torso: -0.02, cuello: -0.5, brazoA: 1.05, codoA: 1.75, brazoB: 1.0, codoB: 1.7, musloA: 0.02, rodillaA: -1.57, musloB: 0.06, rodillaB: -1.57 },
  "arrodillada encogida": { torso: 0.85, cuello: 0.7, brazoA: 0.6, codoA: 1.1, brazoB: 0.55, codoB: 1.1, musloA: 0.15, rodillaA: -1.57, musloB: 0.18, rodillaB: -1.57 },
  abrazada: { torso: 0.25, cuello: 0.35, brazoA: 0.55, codoA: -1.9, brazoB: 0.45, codoB: -1.75 },
  "alcanza arriba": { torso: -0.05, cuello: -0.45, brazoA: 2.75, codoA: 0.1, brazoB: 0.1, codoB: 0.2 },
  "seca lágrima": { torso: 0.1, cuello: 0.25, brazoA: 0.35, codoA: 2.65 },
  "mano al pecho": { brazoA: 0.25, codoA: 2.05 },
  "mano a la boca": { torso: 0.15, cuello: 0.3, brazoA: 0.45, codoA: 2.55 },
  "en el suelo": { torso: 0.35, cuello: 0.55, brazoA: 0.95, codoA: 0.55, brazoB: 0.9, codoB: 0.55, musloA: 2.25, rodillaA: -2.3, musloB: 2.15, rodillaB: -2.2 },
  "sostiene algo": { brazoA: 1.25, codoA: 0.35, brazoB: 1.15, codoB: 0.4 },
  "brazos abiertos": { cuello: -0.35, brazoA: 2.1, codoA: 0.2, brazoB: -1.9, codoB: -0.2 },
};

// Una postura (o la mezcla de dos). Se pueden sumar cambios: postura("sentada", null, 0, { cuello: -0.3 }).
export function postura(a, b = null, u = 0, extra = null) {
  const A = { ...BASE, ...(typeof a === "string" ? POSTURAS[a] : a) };
  const B = b ? { ...BASE, ...(typeof b === "string" ? POSTURAS[b] : b) } : A;
  if ((typeof a === "string" && !POSTURAS[a]) || (typeof b === "string" && !POSTURAS[b])) throw new Error(`No hay postura «${!POSTURAS[a] ? a : b}». Hay: ${Object.keys(POSTURAS).join(", ")}.`);
  const P = {};
  for (const k of Object.keys(BASE)) P[k] = mez(A[k], B[k], u) + (extra?.[k] || 0);
  return P;
}

// Andar: la postura en la fase del paso (radianes; una vuelta = dos pasos).
export function andando(fase, brio = 1) {
  const s = Math.sin(fase), sB = Math.sin(fase + Math.PI);
  return postura({
    torso: 0.06, cuello: 0.08,
    musloA: 0.42 * s * brio, rodillaA: -0.15 - 0.6 * Math.max(0, Math.sin(fase + 1.3)) * brio,
    musloB: 0.42 * sB * brio, rodillaB: -0.15 - 0.6 * Math.max(0, Math.sin(fase + Math.PI + 1.3)) * brio,
    brazoA: -0.35 * s * brio, codoA: 0.3, brazoB: -0.35 * sB * brio, codoB: 0.3,
  });
}

// La vida de quien está quieto: respira (el pecho y los hombros), la cabeza se mueve un poco. semilla: para que dos
// personas no respiren a la vez.
export function conVida(P, t, semilla = 1, fuerza = 1) {
  const r = Math.sin((t / 3.6) * Math.PI * 2 + semilla), r2 = Math.sin((t / 5.3) * Math.PI * 2 + semilla * 2.1);
  return { ...P, torso: P.torso + 0.014 * r * fuerza, cuello: P.cuello + (0.025 * r2 + 0.01 * r) * fuerza, brazoA: P.brazoA + 0.02 * r * fuerza, brazoB: P.brazoB + 0.018 * r * fuerza, _resp: r * fuerza };
}

// ¿Cuánto tiene cerrados los ojos en t? (parpadea cada 3-5 s, 0,14 s)
export function parpadeo(t, semilla = 1) {
  const ciclo = 3.4 + (semilla % 3) * 0.6, f = ((t + semilla * 1.37) % ciclo) / 0.14;
  return f < 1 ? Math.sin(f * Math.PI) : 0;
}

// Dónde queda todo, sin dibujar (coordenadas locales, la cadera en 0,0, mirando a la derecha).
function esqueleto(P) {
  const H = [0, 0];
  const S = sum(H, dir(Math.PI - P.torso, L.torso));
  const C = sum(S, dir(Math.PI - P.torso - P.cuello * 0.6, L.cuello + L.cab));
  const EA = sum(S, dir(P.brazoA, L.brazo)), MA = sum(EA, dir(P.brazoA + P.codoA, L.ante));
  const EB = sum(S, dir(P.brazoB, L.brazo)), MB = sum(EB, dir(P.brazoB + P.codoB, L.ante));
  const KA = sum(H, dir(P.musloA, L.muslo)), FA = sum(KA, dir(P.musloA + P.rodillaA, L.pierna));
  const KB = sum(H, dir(P.musloB, L.muslo)), FB = sum(KB, dir(P.musloB + P.rodillaB, L.pierna));
  return { H, S, C, EA, MA, EB, MB, KA, FA, KB, FB };
}

// Lo alto que queda la cadera sobre el suelo en esa postura (lo más bajo, rodillas o pies, toca el suelo).
export function alturaCadera(P) {
  const e = esqueleto(P);
  return Math.max(e.KA[1], e.FA[1], e.KB[1], e.FB[1]) + 26;
}

function miembro(g, a, b, w, color, claro, al = 1) {
  g.save(); g.lineCap = "round"; g.globalAlpha *= al;
  g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.strokeStyle = claro; g.lineWidth = w * 0.4; g.globalAlpha *= 0.5;
  const o = w * 0.22; g.beginPath(); g.moveTo(a[0] + o, a[1] - o); g.lineTo(b[0] + o, b[1] - o); g.stroke();
  g.restore();
}

export const ROPA = { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55", pantalon: "#2a3240", pantalon2: "#1c222d", piel: "#b9805a", piel2: "#7a4a30", pelo: "#1c1512", zapato: "#e9e1d8" };

// Dibuja la persona con la cadera en (x, y). mira: 1 a la derecha, -1 a la izquierda.
// opciones: esc, mira, t (para el parpadeo), semilla, triste (cejas, 0..1), ropa (colores), luz (0..1, borde cálido).
export function persona(g, x, y, P, { esc = 1, mira = 1, t = 0, semilla = 1, triste = 0, ropa = ROPA, ojos = null, sombra = true } = {}) {
  const e = esqueleto(P), R = ropa;
  const resp = P._resp || 0;
  g.save(); g.translate(x, y); g.scale(mira * esc, esc);
  if (sombra) { const suelo = alturaCadera(P) - 26; g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(30, suelo + 8, 150, 16, 0, 0, Math.PI * 2); g.fill(); }
  // la pierna y el brazo de atrás
  miembro(g, e.H, e.KB, 64, R.pantalon2, "#3a4558"); miembro(g, e.KB, e.FB, 54, R.pantalon2, "#3a4558");
  pie(g, e.KB, e.FB, R.zapato, 0.8);
  miembro(g, [e.S[0] - 6, e.S[1] + 10], e.EB, 46, R.chaqueta2, "#b2453a"); miembro(g, e.EB, e.MB, 40, R.chaqueta2, "#b2453a");
  g.fillStyle = R.piel2; g.beginPath(); g.arc(e.MB[0], e.MB[1], 20, 0, Math.PI * 2); g.fill();
  // el torso, que respira
  miembro(g, e.H, [e.S[0], e.S[1] + 22], 126 + 4 * resp, R.chaqueta, R.claro);
  // la pierna de delante
  miembro(g, e.H, e.KA, 70, R.pantalon, "#55627a"); miembro(g, e.KA, e.FA, 58, R.pantalon, "#55627a");
  pie(g, e.KA, e.FA, R.zapato, 1);
  // el cuello y la cabeza
  const cuelloA = [e.S[0] + 4, e.S[1] - 4], cuelloB = [mez(e.S[0], e.C[0], 0.6), mez(e.S[1], e.C[1], 0.6)];
  miembro(g, cuelloA, cuelloB, 40, R.piel2, R.piel);
  cabeza(g, e.C[0], e.C[1], L.cab, P.cuello + P.torso * 0.4, ojos ?? parpadeo(t, semilla), triste, R);
  // el brazo de delante
  miembro(g, e.S, e.EA, 50, R.chaqueta, R.claro); miembro(g, e.EA, e.MA, 42, R.chaqueta, R.claro);
  g.fillStyle = R.piel; g.beginPath(); g.arc(e.MA[0], e.MA[1], 22, 0, Math.PI * 2); g.fill();
  g.restore();
  const W = (p) => [x + p[0] * mira * esc, y + p[1] * esc];
  return { cadera: W(e.H), hombro: W(e.S), cabeza: W(e.C), r: L.cab * esc, ojo: W([e.C[0] + 34, e.C[1] + 2]), manoA: W(e.MA), manoB: W(e.MB), codoA: W(e.EA), pecho: W([mez(e.H[0], e.S[0], 0.62), mez(e.H[1], e.S[1], 0.62)]), rodillaA: W(e.KA), pies: [W(e.FA), W(e.FB)] };
}

function pie(g, K, F, color, al) {
  const a = Math.atan2(F[1] - K[1], F[0] - K[0]) - Math.PI / 2;
  g.save(); g.globalAlpha *= al; g.translate(F[0], F[1]); g.rotate(a);
  g.fillStyle = color; redondo(g, -26, -8, 90, 32, 13); g.fill();
  g.restore();
}

// La cabeza de perfil, mirando a la derecha; gira con inc (positivo: baja la mirada). cierra: 0..1 los ojos.
function cabeza(g, x, y, r, inc, cierra, triste, R) {
  g.save(); g.translate(x, y); g.rotate(inc * 0.55);
  const gr = g.createRadialGradient(r * 0.45, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
  gr.addColorStop(0, "#e0a77c"); gr.addColorStop(0.55, R.piel); gr.addColorStop(1, R.piel2);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = R.piel; g.beginPath(); g.ellipse(r * 0.98, r * 0.12, r * 0.16, r * 0.13, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = R.pelo;
  g.beginPath(); g.arc(0, 0, r * 1.05, Math.PI * 0.72, Math.PI * 1.78); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(-r * 0.3, -r * 0.3, r * 0.78, r * 0.7, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = R.piel2; g.beginPath(); g.ellipse(-r * 0.05, r * 0.12, r * 0.14, r * 0.2, 0, 0, Math.PI * 2); g.fill();
  // el ojo, que parpadea, y la ceja (triste: baja por fuera)
  const ox = r * 0.6, oy = r * 0.02;
  g.fillStyle = "#2a1a12";
  if (cierra > 0.6) { g.fillRect(ox - r * 0.09, oy - 1, r * 0.18, 3); }
  else { g.beginPath(); g.ellipse(ox, oy, r * 0.07, r * 0.1 * (1 - cierra), 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = R.pelo; g.lineWidth = r * 0.07; g.lineCap = "round";
  g.beginPath(); g.moveTo(ox - r * 0.14, oy - r * 0.2 - triste * r * 0.06); g.lineTo(ox + r * 0.14, oy - r * 0.2 + triste * r * 0.08); g.stroke();
  g.restore();
}
