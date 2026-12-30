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
// escenas realistas: foto de fondo nítida, cámara que se mueve con la voz, luz y partículas por encima
const R = (g, t, c, fondo, o = {}) => e.escena(g, t, c, { fondo, fo: { desenfoque: 0, z: 1.08, ...(o.fo || {}) }, medio: o.medio, frente: o.frente, bloom: o.bloom ?? 0.35, bokeh: o.bokeh ?? 0.3 });
const lluvia = (g, t, n = 70, al = 0.45, ang = 0.18) => { g.save(); g.strokeStyle = `rgba(200,215,235,${al})`; g.lineWidth = 2; for (let i = 0; i < n; i++) { const x = (i * 157.3) % 1180 - 50, y = ((t * 1900 + i * 263) % 2150) - 150; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 60 * ang, y + 60); g.stroke(); } g.restore(); };
const flota = (g, t, txt, x, y, t0, tam = 70, col = "255,255,255") => { const a = su(tr(t, t0 - 0.1, t0 + 0.35)); if (a <= 0) return; g.save(); g.globalAlpha = a * 0.92; g.font = `700 ${tam}px "Poppins", sans-serif`; g.textAlign = "center"; g.shadowColor = "rgba(0,0,0,0.85)"; g.shadowBlur = 18; g.fillStyle = `rgb(${col})`; g.fillText(txt, x, y - 40 * a - (t - t0) * 25); g.restore(); };
const relampago = (g, t, t0) => { const q = t - t0; if (q < 0 || q > 0.45) return; const a = q < 0.08 ? 0.75 : q < 0.16 ? 0.15 : q < 0.24 ? 0.55 : 0.55 * (1 - (q - 0.24) / 0.21); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(200,215,255,${a})`; g.fillRect(-300, -300, 1700, 2500); g.restore(); };
const vela = (g, a) => { g.save(); g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(-300, -300, 1700, 2500); g.restore(); };
// «¿No puedes dormir pensando en lo mismo? Las cuentas, la salud, la familia, ese problema que no te deja en paz.»
// Desde el fotograma 0, foto realista: una joven sentada en el suelo de su cuarto oscuro, abrazada a las rodillas,
// iluminada solo por su celular. La cámara se acerca despacio a su cara; la luz del celular late; en «cuentas»,
// «salud» y «familia» aparecen esas palabras flotando a su alrededor como pensamientos que no la dejan.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(3).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, 0, Tfin, { y: 260, z: 1.0 }, { y: 520, x: 80, z: 1.9 }, { curva: (x) => x });
  R(g, t, c, "re-cuarto-oscuro-sola", {
    medio: (g) => {
      k.brillo(g, 540, 1350, 220 + 30 * Math.sin(t * 7), "150,190,255", 0.35);
      k.particulas(g, t, { tipo: "polvo", n: 26, x0: 200, y0: 900, w: 700, h: 700 });
    },
  });
  flota(g, t, "Las cuentas", 250, 1080, f(2).t("cuentas"), 76); flota(g, t, "La salud", 830, 900, f(2).t("salud"), 76); flota(g, t, "La familia", 780, 1480, f(2).t("familia"), 76);
}
