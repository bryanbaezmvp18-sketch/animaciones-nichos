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
// «que también encuentres una pequeña razón para volver a sonreír.» Destello: en la misma casa humilde llega corriendo
// su hijo con un regalito hecho a mano, un dibujo con un corazón; ella lo recibe y sonríe; todo se entibia de luz.
export const desde = (vv) => vv.frase(16).t("que");
export const entrada = "destello";
const T0 = f(16).t("que"), Tpe = f(16).t("pequena"), Tso = f(16).t("sonreir"), Tfin = f(17).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 80, z: 1.05 }, { x: -20, z: 1.2 });
  const llega = su(tr(t, T0, Tpe)), u = su(tr(t, Tso - 0.8, Tso + 0.2));
  e.escena(g, t, c, {
    fondo: "nv-casa-pobre", fo: { tinte: "255,190,120", tinteAl: 0.4 * u },
    medio: (g) => {
      k.brillo(g, 540, 1400, 700, "255,226,170", 0.5 * u);
      fig(g, t, MAMA, 400, 1890, 1.1, { postura: "sentada", silla: false, cara: k.expresion("llora", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), giro: 0.3, luz: 0.5 * u, semilla: 3 });
      const s = fig(g, t, HIJO, mz(1150, 720, llega), 1890, 0.85, { cara: "feliz", pose: "sostiene", giro: -0.5, paso: llega < 1 ? t * 9 : 0, corre: llega < 1, semilla: 11 });
      const hx = (s.manoIzq[0] + s.manoDer[0]) / 2, hy = (s.manoIzq[1] + s.manoDer[1]) / 2;
      g.save(); g.translate(hx, hy - 40); g.rotate(-0.15); g.fillStyle = "#fffaf0"; g.fillRect(-70, -90, 140, 120); sp.corazonLuz(g, 0, -30, 34, { al: 1 }); g.restore();
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.8 * u),
    bloom: 0.5,
  });
}
