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
// «el regalo más costoso» Barrido: un regalo dorado gigante cae del cielo y aterriza brillando frente al banquete
// desenfocado; trae una etiqueta con «$$$»; la cámara se aleja para que quepa.
export const desde = (vv) => vv.frase(8).t("el");
export const entrada = "barrido";
const T0 = f(8).t("el"), Tfin = f(8).t("la", 3);
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { z: 1.25 }, { z: 1.0 });
  const u = k.entra(tr(t, T0, T0 + 0.6));
  e.escena(g, t, c, {
    fondo: "nv-banquete", fo: { desenfoque: 9, oscuro: 0.25 },
    medio: (g) => {
      k.brillo(g, 540, 1350, 700, "255,214,120", 0.6);
      k.objeto(g, "regalo", 540, mz(900, 1820, u), 3.2, { color: "#e8b83a" });
      g.save(); g.translate(760, mz(500, 1400, u)); g.rotate(0.2); g.fillStyle = "#fff"; k.redondo(g, -80, -40, 200, 80, 14); g.fill(); g.fillStyle = "#3a2a20"; g.font = "800 50px Figtree"; g.fillText("$$$", -50, 18); g.restore();
    },
    frente: (g) => e.lucesCerca(g, t, 1990, 0.7, { comba: -80 }),
  });
}
