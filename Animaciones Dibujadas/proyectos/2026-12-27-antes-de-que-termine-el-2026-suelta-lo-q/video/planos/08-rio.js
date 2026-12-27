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
// «Te entrego el rencor, porque ya no quiero cargarlo. Te entrego la culpa, porque tú ya me perdonaste.» Barrido a la
// orilla del río al atardecer: ella lanza una piedra pesada al agua en «rencor» y salpica; en «culpa» deja caer el saco al
// río y la corriente se lo lleva brillando; ella respira aliviada; la cámara se desliza por la orilla.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tre = f(9).t("rencor"), Tcu = f(10).t("culpa"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -100, z: 1.12 }, { x: 80, y: 20, z: 1.04 });
  const tiro = tr(t, Tre - 0.2, Tre + 0.6), suelta = tr(t, Tcu - 0.1, Tfin - 0.3), alivio = su(tr(t, Tcu + 0.5, Tfin - 0.2));
  e.escena(g, t, c, {
    fondo: "fa-rio",
    medio: (g) => {
      if (tiro > 0 && tiro < 1) co.piedra(g, mz(560, 760, tiro), 1350 - Math.sin(tiro * Math.PI) * 380 + 260 * tiro, 40, t * 6);
      const sp1 = tr(t, Tre + 0.6, Tre + 1.6); if (sp1 > 0 && sp1 < 1) for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = (1 - sp1) * 0.8; g.strokeStyle = "#fff4dc"; g.lineWidth = 6; g.beginPath(); g.ellipse(760, 1610, 40 + 160 * sp1 + i * 40, 12 + 40 * sp1 + i * 10, 0, 0, 7); g.stroke(); g.restore(); }
      if (suelta > 0 && suelta < 1) { const sx = mz(640, 1100, suelta), sy = mz(1500, 1440, suelta); co.saco(g, sx, sy, mz(1.2, 0.6, suelta), suelta * 2); k.brillo(g, sx, sy, 160, "255,214,140", 0.5 * suelta); }
      const yc = 1900 - k.altoCabeza("mujer") * 1.1;
      if (t < Tcu) co.saco(g, 380, yc + 230, 1.2, 0.2);
      fig(g, t, ELLA, 480, 1900, 1.1, { cara: k.expresion("triste", "paz", alivio), pose: t > Tre - 0.3 && t < Tre + 0.5 ? "mano extendida" : k.poseFrente("abajo", "brazos abiertos", alivio), giro: 0.5, luz: 0.4 * alivio, semilla: 3 });
    },
    bloom: 0.45,
  });
}
