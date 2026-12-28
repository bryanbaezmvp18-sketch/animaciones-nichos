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
import * as ca from "../s/caracter.js";
import * as eb from "../s/estoybien.js";
import * as pr from "../s/proceso.js";
const ELLA = MAMA;
const fuegos = (g, t, lista) => { for (const [x, y, t0, col] of lista) { const u = (t - t0) / 1.4; if (u < 0 || u > 1) continue; const r = 40 + 230 * k.sale(Math.min(1, u * 1.6)); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 60 * u * u; g.globalAlpha = (1 - u) * 0.9; g.fillStyle = col; g.beginPath(); g.arc(px, py, 7 * (1 - u * 0.6), 0, 7); g.fill(); } g.restore(); k.brillo(g, x, y, 260, "255,220,160", 0.35 * (1 - u)); } };
const muchos = (T0, n, dt) => { const L = []; for (let i = 0; i < n; i++) L.push([180 + ((i * 337) % 720), 240 + ((i * 211) % 420), T0 + i * dt, ["#ffd27a", "#ff7a9a", "#9ad8ff", "#c8ff9a"][i % 4]]); return L; };
const EL = { tipo: "hombre", ropa: { chaqueta: "#3a6ac0", chaqueta2: "#24488a", claro: "#6a94e0" } };
const linterna = (g, t, x, y, s, al = 1) => { g.save(); g.globalAlpha = al; g.translate(x, y); g.scale(s, s); k.brillo(g, 0, 0, 90, "255,190,110", 0.7); g.fillStyle = "#ffcf7a"; k.redondo(g, -26, -34, 52, 68, 14); g.fill(); g.fillStyle = "#fff2c8"; k.redondo(g, -14, -22, 28, 44, 10); g.fill(); g.restore(); };
// «Sabe lo que estás cargando en silencio, las lágrimas que nadie vio y las oraciones que hiciste a escondidas.» Barrido
// al cuarto humilde de noche, solo con la luz de la luna: él, de rodillas junto a la cama, carga un saco pesado a la
// espalda; en «lágrimas» le caen lágrimas; en «oraciones» de sus manos juntas suben lucecitas a escondidas hacia la
// ventana; la cámara lo rodea despacio.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tla = f(4).t("lagrimas"), Tor = f(4).t("oraciones"), Tfin = Tor;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -260, y: 60, z: 1.0 }, { x: 160, y: -60, z: 1.45 }, { curva: (x) => x });
  const o = su(tr(t, Tor - 0.3, Tor + 0.5));
  e.escena(g, t, c, {
    fondo: "dg-cuarto-luna",
    medio: (g) => {
      k.rayosLuz(g, t, 220, 700, 0.5, 300, 1400, 0.35);
      const yc = 1900 - k.altoCabeza("hombre") * 0.8;
      co.saco(g, 700, yc + 200, 1.2, 0.3);
      const s = fig(g, t, EL, 540, 1900, 1.1, { postura: "arrodillada", cara: t > Tla - 0.2 ? "llora" : "cansada", pose: "orando", giro: 0.3, luz: 0.3 * o, semilla: 2 });
      if (t > Tla - 0.2) { vo.lagrima(g, s.ojos[0][0], s.ojos[0][1] + 20, s.ojos[0][0] - 8, s.ojos[0][1] + 220, tr(t, Tla, Tla + 0.8)); vo.lagrima(g, s.ojos[1][0], s.ojos[1][1] + 20, s.ojos[1][0] + 8, s.ojos[1][1] + 220, tr(t, Tla + 0.4, Tla + 1.2)); }
      for (let i = 0; i < 8; i++) { const q = ((t - Tor) * 0.6 + i * 0.13) % 1; if (t < Tor) break; k.brillo(g, s.pecho[0] + Math.sin(i * 2 + t * 2) * 60 - q * 280, s.pecho[1] - 40 - q * 800, 22, "255,226,150", o * (1 - q)); }
    },
    bloom: 0.5,
  });
}
