// «Lo que hoy te duele, mañana puede convertirse en tu testimonio.»
// Corte en «Lo»: un cuenco de cerámica crema sobre una mesa oscura, bajo la lámpara. «duele»: se agrieta y se parte
// en trozos que se separan. «mañana»: los trozos vuelven a su sitio y las grietas se llenan de oro; «testimonio»: el
// oro brilla y un reflejo lo recorre. El cuenco, entero y más bonito que antes, reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
const f7 = v.frase(7);
export const desde = (vv) => vv.frase(7).inicio;
const Tduele = f7.t("duele"), Tman = f7.t("manana"), Tconv = f7.t("convertirse"), Ttest = f7.t("testimonio");
export const rompe = Tduele + 0.08, vuelve = Tman + 0.55, brilla = Ttest;

// ---------------------------------------------------------------- el cuenco (una vez, en su lienzo)
const W = 760, H = 560, CX = 380, RIM = 170, RX = 330, RY = 92, FONDO = 470;
const cuenco = k.lienzo(W, H), gc = cuenco.getContext("2d");
{
  const g = gc;
  // el cuerpo: del borde a la base
  g.beginPath(); g.moveTo(CX - RX, RIM);
  g.bezierCurveTo(CX - RX + 10, RIM + 230, CX - 140, FONDO, CX - 110, FONDO);
  g.lineTo(CX + 110, FONDO);
  g.bezierCurveTo(CX + 140, FONDO, CX + RX - 10, RIM + 230, CX + RX, RIM);
  g.ellipse(CX, RIM, RX, RY, 0, 0, Math.PI, false);
  g.closePath();
  const gr = g.createLinearGradient(CX - RX, 0, CX + RX, 0);
  gr.addColorStop(0, "#6d5f55"); gr.addColorStop(0.35, "#d8cbbd"); gr.addColorStop(0.62, "#f6eee4"); gr.addColorStop(1, "#9c8b7c");
  g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, 0, 0, W, H);
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  const sombra = g.createLinearGradient(0, RIM, 0, FONDO); sombra.addColorStop(0, "rgba(0,0,0,0)"); sombra.addColorStop(1, "rgba(40,25,15,0.45)");
  g.fillStyle = sombra; g.fillRect(0, 0, W, H);
  // una franja de esmalte azul cerca del borde
  g.strokeStyle = "rgba(47,111,106,0.75)"; g.lineWidth = 14; g.beginPath(); g.ellipse(CX, RIM + 52, RX - 14, RY - 8, 0, 0.1, Math.PI - 0.1); g.stroke();
  g.restore();
  // la boca: el interior
  g.beginPath(); g.ellipse(CX, RIM, RX, RY, 0, 0, Math.PI * 2);
  const ig = g.createLinearGradient(0, RIM - RY, 0, RIM + RY); ig.addColorStop(0, "#5a4a3e"); ig.addColorStop(0.6, "#b8a796"); ig.addColorStop(1, "#e6dbcf");
  g.fillStyle = ig; g.fill();
  g.strokeStyle = "#fbf6ef"; g.lineWidth = 7; g.stroke();
  // el brillo del esmalte
  g.save(); g.globalCompositeOperation = "screen";
  const bg = g.createRadialGradient(CX + 150, RIM + 140, 0, CX + 150, RIM + 140, 120); bg.addColorStop(0, "rgba(255,250,240,0.6)"); bg.addColorStop(1, "rgba(255,250,240,0)");
  g.fillStyle = bg; g.fillRect(0, 0, W, H); g.restore();
}

// ---------------------------------------------------------------- las grietas y los trozos
const P0 = [CX + 30, RIM + 150];
const az = k.azar(707);
const ANG = [-1.75, -0.95, -0.2, 0.55, 1.35, 2.2, 3.0, 3.75];
const GRIETAS = ANG.map((a) => {
  const l = [P0]; let r = 0, b = a;
  while (r < 520) { r += 40 + az() * 40; b += (az() - 0.5) * 0.35; l.push([P0[0] + Math.cos(b) * r, P0[1] + Math.sin(b) * r * 0.8]); }
  return l;
});
const TROZOS = ANG.map((a, i) => {
  const a2 = ANG[(i + 1) % ANG.length] + (i === ANG.length - 1 ? Math.PI * 2 : 0);
  const poly = [...GRIETAS[i], [P0[0] + Math.cos(a) * 1500, P0[1] + Math.sin(a) * 1500], [P0[0] + Math.cos((a + a2) / 2) * 1500, P0[1] + Math.sin((a + a2) / 2) * 1500], [P0[0] + Math.cos(a2) * 1500, P0[1] + Math.sin(a2) * 1500], ...GRIETAS[(i + 1) % ANG.length].slice().reverse()];
  const m = (a + a2) / 2;
  return { poly, dir: [Math.cos(m), Math.sin(m) * 0.7], d: 70 + az() * 50, gira: (az() - 0.5) * 0.35, cae: 20 + az() * 40 };
});
const oro = k.lienzo(W, H), go = oro.getContext("2d");

export function dibuja(g, t) {
  // la mesa y la lámpara
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.5, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  k.luzCalida(g, 560, 1050, 900, 1);

  const zoom = mz(1.0, 1.1, su(tr(t, f7.inicio, v.frase(7).fin + 0.3)));
  const sep = k.entra(tr(t, rompe, rompe + 0.45)) * (1 - su(tr(t, Tman, vuelve)));
  const grieta = su(tr(t, Tduele - 0.12, rompe));
  const dorado = su(tr(t, Tman + 0.35, Tconv + 0.3));
  const brillo = k.pulso(t, brilla + 0.25, 0.35);

  g.save(); g.translate(540, 1080); g.scale(zoom * 1.25, zoom * 1.25); g.translate(-CX, -H / 2);
  // la sombra en la mesa
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(CX, FONDO + 8, 260 + sep * 80, 34, 0, 0, Math.PI * 2); g.fill();
  if (sep <= 0.001) {
    g.drawImage(cuenco, 0, 0);
  } else {
    for (const p of TROZOS) {
      g.save();
      g.translate(p.dir[0] * p.d * sep, p.dir[1] * p.d * sep + p.cae * sep);
      g.translate(P0[0], P0[1]); g.rotate(p.gira * sep); g.translate(-P0[0], -P0[1]);
      g.beginPath(); p.poly.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip();
      g.drawImage(cuenco, 0, 0);
      g.restore();
    }
  }
  // las grietas: oscuras al romperse, de oro al volver
  if (grieta > 0) {
    go.setTransform(1, 0, 0, 1, 0, 0); go.clearRect(0, 0, W, H); go.globalCompositeOperation = "source-over";
    go.lineJoin = "round"; go.lineCap = "round";
    const largo = grieta;
    for (const l of GRIETAS) {
      const n = Math.max(2, Math.ceil(l.length * largo));
      go.beginPath(); l.slice(0, n).forEach(([x, y], j) => (j ? go.lineTo(x, y) : go.moveTo(x, y)));
      if (dorado > 0) { go.strokeStyle = `rgba(255,205,110,${dorado})`; go.lineWidth = 9; go.shadowColor = "rgba(255,190,90,0.9)"; go.shadowBlur = 12 + 30 * brillo; go.stroke(); go.shadowBlur = 0; }
      if (dorado < 1 && sep <= 0.001) { go.strokeStyle = `rgba(40,25,18,${(1 - dorado) * 0.9})`; go.lineWidth = 4; go.stroke(); }
    }
    go.globalCompositeOperation = "destination-in"; go.drawImage(cuenco, 0, 0);
    if (sep <= 0.001) g.drawImage(oro, 0, 0);
  }
  g.restore();
  // el reflejo que recorre el oro en «testimonio»
  if (dorado > 0.5) {
    const sx = mz(260, 820, su(tr(t, brilla, brilla + 0.8)));
    k.brillo(g, sx, 1060 + (sx - 540) * 0.1, 320, "255,214,150", 0.6 * Math.sin(Math.PI * tr(t, brilla, brilla + 0.8)));
    k.luzCalida(g, 540, 1080, 700, 0.35 * dorado + 0.4 * brillo, "255,200,120");
  }
  k.vineta(g, 0.62); k.grano(g, t, 0.07);
}
