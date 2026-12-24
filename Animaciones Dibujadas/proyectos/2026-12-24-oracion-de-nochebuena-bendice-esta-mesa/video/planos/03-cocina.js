import * as k from "#kit";
import { v } from "#voz";
import * as e from "../esc.js";
import * as n from "../navidad.js";
import * as sp from "../s/piezas.js";
import * as sm from "../s/mundo.js";
import * as fa from "../s/familia.js";
import * as de from "../s/deudas.js";
import * as co from "../s/corazon.js";
import * as al from "../s/alegria.js";
import * as vo from "../s/volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (i) => v.frase(i);
const fig = (g, t, P, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...P, ...o, ropa: { ...(P.ropa || {}), ...(o.ropa || {}) }, t, esc });
const MAMA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#b8322c", chaqueta2: "#7e1f1a", claro: "#e0645a", pelo: "#2a1a12" } };
const PAPA = { tipo: "hombre", ropa: { chaqueta: "#2f6b4a", chaqueta2: "#1d4a32", claro: "#5a9a72" } };
const HIJO = { tipo: "nino", ropa: { chaqueta: "#3a6ac0", chaqueta2: "#24488a", claro: "#6a94e0" } };
const HIJA = { tipo: "nina", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878" } };
const ABUELA = { tipo: "abuela", ropa: { chaqueta: "#7a4a8c", chaqueta2: "#52305e", claro: "#a678b8" } };
const ABUELO = { tipo: "abuelo" };
// «Gracias por el pan, por la comida y por las manos que la prepararon.» Barrido a la cocina: la abuela saca el pan del
// horno y la mamá revuelve la olla que echa vapor; en «manos» la mamá levanta orgullosa la bandeja de tamales.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tma = f(4).t("manos"), Tfin = f(5).inicio;
const bandeja = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#c9c2b4"; k.redondo(g, -150, -20, 300, 40, 18); g.fill(); for (let i = 0; i < 5; i++) { g.fillStyle = "#e8c25a"; g.beginPath(); g.ellipse(-110 + i * 55, -34, 26, 18, 0.3, 0, 7); g.fill(); g.fillStyle = "#b5892e"; g.beginPath(); g.ellipse(-110 + i * 55, -30, 18, 8, 0.3, 0, 7); g.fill(); } g.restore(); };
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -80, y: 60, z: 1.18 }, { x: 60, y: 0, z: 1.06 });
  const u = su(tr(t, Tma - 0.3, Tma + 0.4));
  e.escena(g, t, c, {
    fondo: "nb-cocina", fo: { desenfoque: 0.6 },
    medio: (g) => {
      for (let i = 0; i < 5; i++) { const p = ((t * 0.5 + i * 0.2) % 1); k.brillo(g, 380 + Math.sin(t * 2 + i) * 30, 1080 - p * 320, 50, "255,255,255", 0.25 * (1 - p)); }
      fig(g, t, ABUELA, 760, 1900, 1.0, { cara: "sonrie", pose: "sostiene", giro: -0.4, semilla: 5 });
      const s = fig(g, t, MAMA, 360, 1900, 1.1, { cara: k.expresion("sonrie", "feliz", u), pose: "sostiene", giro: 0.2, semilla: 3 });
      const hx = (s.manoIzq[0] + s.manoDer[0]) / 2, hy = (s.manoIzq[1] + s.manoDer[1]) / 2;
      bandeja(g, hx, hy - 10, 1.0);
      k.brillo(g, hx, hy - 30, 220, "255,214,140", 0.5 * u);
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.6),
  });
}
