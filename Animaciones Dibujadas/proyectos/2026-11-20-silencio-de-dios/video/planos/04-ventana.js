// «No pierdas la fe solo porque todavía no ves resultados. Sigue orando, sigue confiando…»
// Corte en «No»: el cuarto a oscuras, ella en la ventana, la vela ya gastada y apagada. «fe»: la vela se enciende
// otra vez y el cuarto vuelve a la luz cálida. «no ves resultados»: la cámara va a la ventana: el cielo sigue oscuro.
// «Sigue orando»: vuelve a sus manos juntas; salen palabras de luz otra vez, despacio («gracias», «confío en ti»…);
// «confiando»: suben, tranquilas, y se apagan antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz } = k;
const f9 = v.frase(9), f10 = v.frase(10);
export const desde = (vv) => vv.frase(9).inicio;
const Tfe = f9.t("fe"), Tves = f9.t("ves"), Tres = f9.t("resultados"), Tsig = f10.t("sigue"), Tor = f10.t("orando"), Tconf = f10.t("confiando"), Tfin = v.frase(11).inicio;
export const enciende = Tfe + 0.02;
export const momentos = { Tfe, Tor, Tconf };

const LARGO = 0.28;
const camX = k.claves([[f9.inicio, 590], [Tfe + 0.3, 600], [Tves - 0.3, 760], [Tres + 0.5, 800], [Tsig - 0.1, 600], [Tor + 0.3, 545], [Tconf + 0.4, 560], [Tfin, 560]]);
const camY = k.claves([[f9.inicio, 1140], [Tfe + 0.3, 1130], [Tves - 0.3, 960], [Tres + 0.5, 900], [Tsig - 0.1, 1100], [Tor + 0.3, 1150], [Tconf + 0.4, 1050], [Tfin, 1040]]);
const camZ = k.claves([[f9.inicio, 1.45], [Tfe + 0.3, 1.6], [Tves - 0.3, 1.55], [Tres + 0.5, 1.5], [Tsig - 0.1, 1.6], [Tor + 0.3, 1.95], [Tconf + 0.4, 1.7], [Tfin, 1.68]]);
const PAL = ["gracias", "confío en ti", "sigo aquí", "en tus manos"].map((texto, i) => ({ texto, t0: Tor - 0.2 + i * 0.32, dx: [-60, 50, -20, 40][i] }));

export function dibuja(g, t) {
  const c = { x: camX(t), y: camY(t), z: camZ(t) };
  const llama = k.entra(tr(t, enciende, enciende + 0.25));
  const oscuro = 0.82 * (1 - 0.75 * su(tr(t, enciende, enciende + 0.6)));
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  m.cuarto(g, t, { reloj: 5 });
  const s = m.arrodillada(g, m.RODILLA[0], m.RODILLA[1], 1, { inclina: 0.3, alza: 0.15 * su(tr(t, Tves - 0.4, Tves)) * (1 - su(tr(t, Tsig - 0.3, Tsig + 0.2))) });
  m.vela(g, t, m.VELA[0], m.VELA[1], 1, LARGO, 0);
  g.fillStyle = `rgba(4,3,3,${oscuro})`; g.fillRect(-1500, -1500, 4000, 5000);
  m.vela(g, t, m.VELA[0], m.VELA[1], 1, LARGO, llama);
  const yv = m.VELA[1] - (40 + 140 * LARGO) - 14;
  const fg = tr(t, enciende - 0.02, enciende + 0.45);
  if (fg > 0 && fg < 1) k.brillo(g, m.VELA[0], yv - 20, 380, "255,214,150", Math.sin(Math.PI * fg) * 0.9);
  for (const p of PAL) {
    const a = t - p.t0;
    if (a <= 0) continue;
    const al = su(tr(a, 0, 0.4)) * (1 - su(tr(t, Tfin - 0.55, Tfin - 0.2)));
    const y = s.manos[1] - 60 - a * 150, sy = 960 + (y - c.y) * c.z;
    m.palabraLuz(g, p.texto, s.manos[0] + p.dx * su(tr(a, 0, 1)), y, 34 / c.z * 1.6, al * su(tr(sy, 480, 600)));
  }
  g.restore();
  k.vineta(g, 0.66); k.grano(g, t, 0.07);
}
