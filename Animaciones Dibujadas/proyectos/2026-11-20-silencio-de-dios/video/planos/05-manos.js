// «Porque aunque hoy no escuches su voz, eso no significa que Dios haya soltado tu mano. Amén.»
// Corte en «Porque»: de cerca, en la oscuridad cálida, su mano abierta que sube, buscando; tiembla un poco.
// «Dios»: desde arriba baja una mano de luz; «tu mano»: la toma, y un golpe de luz cálida lo llena todo.
// «Amén»: la cámara se aleja un poco; las dos manos juntas, en la luz. Reposo hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz } = k;
const f11 = v.frase(11), f12 = v.frase(12);
export const desde = (vv) => vv.frase(11).inicio;
const Tvoz = f11.t("voz"), Tdios = f11.t("dios"), Tsolt = f11.t("soltado"), Tmano = f11.t("mano"), Tamen = f12.t("amen"), FIN = v.duracion;
export const toma = Tmano + 0.05;
export const momentos = { Tdios, toma, Tamen };

const azB = k.azar(4);
const BOKEH = Array.from({ length: 30 }, () => ({ x: azB() * 1080, y: 500 + azB() * 1300, r: 20 + azB() * 60, a: 0.05 + azB() * 0.12, f: azB() * 6 }));

// una mano abierta de piel, dedos hacia arriba (coordenadas como la mano de luz)
function manoPiel(g, x, y, esc, ang) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  // la manga y el antebrazo
  g.fillStyle = m.ROJO; k.redondo(g, -80, 180, 160, 700, 60); g.fill();
  g.fillStyle = "#ef6a55"; g.globalAlpha = 0.35; k.redondo(g, 20, 190, 40, 680, 20); g.fill(); g.globalAlpha = 1;
  const pg = g.createLinearGradient(-90, 0, 90, 0); pg.addColorStop(0, m.PIEL2); pg.addColorStop(0.55, m.PIEL); pg.addColorStop(1, "#d99a6e");
  g.fillStyle = pg; k.redondo(g, -60, 90, 120, 120, 40); g.fill();
  k.redondo(g, -90, -60, 180, 170, 70); g.fill();
  [[-75, -40], [-30, -55], [15, -55], [60, -45]].forEach(([fx, fy], i) => { k.redondo(g, fx - 2, fy - [130, 175, 170, 120][i], 38, [150, 195, 190, 140][i], 19); g.fill(); });
  g.save(); g.translate(80, 40); g.rotate(0.7); k.redondo(g, -18, -110, 38, 120, 19); g.fill(); g.restore();
  g.strokeStyle = "rgba(90,50,30,0.45)"; g.lineWidth = 3;
  for (const fx of [-36, 10, 55]) { g.beginPath(); g.moveTo(fx, -50); g.lineTo(fx, -110); g.stroke(); }
  g.restore();
}

export function dibuja(g, t) {
  const baja = k.entra(tr(t, Tdios - 0.2, toma));
  const golpe = tr(t, toma - 0.05, toma + 0.7), luz = su(tr(t, toma - 0.1, toma + 0.5));
  const aleja = su(tr(t, Tamen - 0.2, FIN - 0.3));
  // el fondo: oscuridad cálida con luces desenfocadas
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, "#0b0908"); gr.addColorStop(1, "#1d140e");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { const rg = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); rg.addColorStop(0, `rgba(242,166,90,${b.a * (1 + luz)})`); rg.addColorStop(1, "rgba(242,166,90,0)"); g.fillStyle = rg; g.fillRect(b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r); }
  g.restore();
  k.luzCalida(g, 540, 1000, 900, 0.35 + 0.6 * luz);

  g.save(); g.translate(540, 1080); const e = 1 - 0.18 * aleja; g.scale(e, e); g.translate(-540, -1080);
  // su mano: sube buscando, tiembla un poco hasta que la toman
  const sube = su(tr(t, f11.inicio, Tvoz + 0.4)), tiembla = Math.sin(t * 31) * 2.5 * (1 - luz);
  const E = 1.75, hx = 540 + tiembla, hy = mz(1650, 1330, sube) + 20 * baja;
  manoPiel(g, hx, hy, E, -0.08);
  // la mano de luz: baja desde arriba, dedos hacia abajo, y la toma
  if (baja > 0) {
    const lx = 560, ly = mz(-500, hy - 380, baja);
    m.manoLuz(g, lx, ly, E, Math.PI + 0.08, 0.6 + 0.4 * baja);
    k.brillo(g, lx, ly + 40, 300, "255,226,170", 0.5 * baja);
  }
  if (golpe > 0 && golpe < 1) k.brillo(g, 550, hy - 200, 900, "255,226,170", Math.sin(Math.PI * golpe) * 0.9);
  if (luz > 0) k.brillo(g, 550, hy - 200, 600, "255,214,150", 0.6 * luz);
  g.restore();
  // velo tras el subtítulo
  const vg = g.createLinearGradient(0, 200, 0, 620); vg.addColorStop(0, "rgba(8,6,6,0)"); vg.addColorStop(0.3, `rgba(8,6,6,${0.5 * luz})`); vg.addColorStop(0.7, `rgba(8,6,6,${0.5 * luz})`); vg.addColorStop(1, "rgba(8,6,6,0)");
  g.fillStyle = vg; g.fillRect(0, 200, 1080, 420);
  k.vineta(g, 0.62); k.grano(g, t, 0.07);
}
