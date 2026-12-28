// Las piezas de «Señor, estoy cansado, pero no quiero rendirme». El protagonista es él: un hombre con la chaqueta roja.
import * as k from "#kit";
import * as fa from "./familia.js";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
import * as vi from "./viernes.js";
import * as vo from "./volver.js";
import * as pr from "./proceso.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { conCam, amanecer, lluvia, oscuro, corazonLuz, reloj, pensamientos, celularPeq, camaNoche, quien } = fa;
export const { preguntas, plan, burbujas, nubeOscura, SOMBRA } = mi;
export const { muro, gentePasa, recuerdos } = si;
export const { bateria } = vi;
export const { ruinas } = vo;
export const { logros, confeti } = pr;

export const EL = { tipo: "hombre", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } };
export const LUZ = { chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };

// él con los pies en (x, suelo), o con la cara en (x, yCara)
export const el = (g, t, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...EL, ...o, ropa: { ...EL.ropa, ...(o.ropa || {}) }, t, esc });
export const elCara = (g, t, x, yCara, esc, o = {}) => el(g, t, x, yCara + k.altoCabeza("hombre", o.postura) * esc, esc, o);

// una figura de luz (la presencia de Dios) de frente
export function figuraLuz(g, t, x, suelo, esc, al = 1, o = {}) {
  if (al <= 0.003) return;
  k.brillo(g, x, suelo - 500 * esc, 700 * esc, "255,226,170", 0.7 * al);
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.6 * al;
  k.figura(g, x, suelo, { tipo: "hombre", ropa: LUZ, cara: { cierra: 1, sonrisa: 0.4 }, sombra: false, t, esc, ...o });
  g.restore();
}


// las facturas sobre la mesa
export function facturas(g, t, x, y, s) {
  const az = k.azar(61);
  for (let i = 0; i < 7; i++) {
    g.save(); g.translate(x + (az() - 0.5) * 520 * s, y + (az() - 0.5) * 60 * s); g.rotate((az() - 0.5) * 0.6); g.scale(s, s);
    g.fillStyle = "#efe6d6"; g.fillRect(-80, -50, 160, 100); g.fillStyle = "rgba(90,70,50,0.5)"; for (let j = 0; j < 3; j++) g.fillRect(-60, -30 + j * 22, 90 - j * 15, 8);
    g.fillStyle = "#C9372C"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("$", 52, 34);
    g.restore();
  }
}
