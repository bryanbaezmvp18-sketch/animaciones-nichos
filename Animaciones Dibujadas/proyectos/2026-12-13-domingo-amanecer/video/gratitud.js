// Las piezas de «Señor, que nunca me falte tu presencia». Ella, una mamá (suéter mostaza, pelo largo), su esposo, su
// hijo, su hija y su mamá (la abuela). Tonos cálidos de hogar; gratitud por lo sencillo.
import * as k from "#kit";
import * as pd from "./padre.js";
import * as lu from "./lunes.js";
import * as al from "./alegria.js";
const { suave: su, tramo: tr, mez: mz } = k;
export * from "./padre.js";
export const ventanaManana = lu.ventanaManana, burbujas = al.burbujas;

export const MAMI = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#d09a3a", chaqueta2: "#9a6c22", claro: "#f0c070", pelo: "#2a1a12" } };
export const ESPOSO = { tipo: "hombre", ropa: { chaqueta: "#4a6a8a", chaqueta2: "#30485e", claro: "#7a9ab8" } };
export const NINO = { tipo: "nino" }, NINA = { tipo: "nina" }, ABUELA = { tipo: "abuela" };
export const mami = (g, t, x, suelo, esc, o = {}) => pd.quien(g, t, MAMI, x, suelo, esc, o);

// ---------------------------------------------------------------- huellas de luz que se van encendiendo detrás de sus pasos
export function huellas(g, t, puntos, u) {
  puntos.forEach(([x, y, s], i) => {
    const a = su(tr(u, i / puntos.length, i / puntos.length + 0.2)); if (a <= 0) return;
    g.save(); g.translate(x, y); g.scale(s, s * 0.5); g.rotate(i % 2 ? 0.2 : -0.2);
    g.fillStyle = `rgba(255,226,160,${0.85 * a})`; g.beginPath(); g.ellipse(0, 0, 22, 40, 0, 0, Math.PI * 2); g.fill();
    for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(-16 + j * 11, -50 + Math.abs(j - 1.5) * 4, 6, 0, Math.PI * 2); g.fill(); }
    g.restore();
    k.brillo(g, x, y, 90 * s, "255,214,150", 0.6 * a);
  });
}

// ---------------------------------------------------------------- la balanza: el dinero de un lado, el corazón del otro (gana el corazón)
export function balanza(g, t, x, y, s, gana = 0) {
  const ang = mz(0.18, -0.22, su(gana));
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#c89a4a"; g.fillRect(-14, 0, 28, 420); g.fillRect(-120, 400, 240, 30);
  g.save(); g.rotate(ang);
  g.strokeStyle = "#e8b84a"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(-320, 0); g.lineTo(320, 0); g.stroke();
  for (const sx of [-1, 1]) {
    g.save(); g.translate(sx * 300, 0); g.rotate(-ang);
    g.strokeStyle = "#c89a4a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, 160); g.moveTo(0, 0); g.lineTo(90, 160); g.stroke();
    g.fillStyle = "#e8b84a"; g.beginPath(); g.ellipse(0, 165, 110, 22, 0, 0, Math.PI * 2); g.fill();
    if (sx < 0) { k.objeto(g, "billetes", -20, 120, 1.0, { al: 1 - 0.4 * gana }); k.objeto(g, "monedas", 40, 135, 0.8, { al: 1 - 0.4 * gana }); }
    else pd.corazonLuz(g, 0, 105, 62 * (1 + 0.15 * su(gana)), { al: 1 });
    g.restore();
  }
  g.restore();
  g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(0, 0, 26, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- una mesa sencilla (tablero y frente)
export const mesa = (g, y, col = "#8a5a32", col2 = "#5a3a22") => { g.fillStyle = col; g.fillRect(-100, y, 1280, 40); g.fillStyle = col2; g.fillRect(-100, y + 40, 1280, 1920 - y); };

// ---------------------------------------------------------------- la laptop de cerca, con su nube encima
export function laptop(g, t, x, y, s, cierra = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#2a2e38"; g.fillRect(-200, 0, 400, 26);
  g.save(); g.scale(1, Math.max(0.04, 1 - cierra));
  g.fillStyle = "#1a1e28"; k.redondo(g, -180, -250, 360, 250, 14); g.fill();
  g.fillStyle = "#6a9ad8"; g.fillRect(-160, -230, 320, 210);
  g.fillStyle = "rgba(255,255,255,0.6)"; for (let i = 0; i < 5; i++) g.fillRect(-140, -210 + i * 36, 200 + (i % 2) * 60, 14);
  g.restore(); g.restore();
  k.brillo(g, x, y - 120 * s, 300 * s, "150,190,255", 0.4 * (1 - cierra));
}
