// «Respira, ten fe y sigue adelante. Porque aunque hoy no entiendas lo que está pasando, Dios sigue caminando contigo.
// Amén.»
// Corte en «Respira»: un camino de noche que se pierde en el horizonte; la persona de pie, de espaldas, bajo la única
// farola encendida. «Respira»: su luz se abre y se cierra, como una respiración. «fe»: las farolas se encienden una
// detrás de otra hasta el horizonte. «sigue adelante»: echa a andar. «Dios»: a su lado aparece una figura de luz que
// camina con ella; la cámara sube y el horizonte empieza a clarear. «Amén»: desde arriba, los dos caminando hacia el
// amanecer, que se abre cálido. Reposa hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
const f8 = v.frase(8), f9 = v.frase(9), f10 = v.frase(10);
export const desde = (vv) => vv.frase(8).inicio;
const Tresp = f8.t("respira"), Tfe = f8.t("fe"), Tsigue = f8.t("sigue"), Tadel = f8.t("adelante");
const Tdios = f9.t("dios"), Tcam = f9.t("caminando"), Tcon = f9.t("contigo"), Tamen = f10.t("amen"), FIN = v.duracion;
export const momentos = { Tresp, Tfe, Tsigue, Tdios, Tcon, Tamen };

// las farolas: a los lados del camino, cada 14 unidades
const FAROLAS = Array.from({ length: 30 }, (_, i) => ({ x: i === 0 ? -2.5 : i % 2 ? 4.2 : -4.2, z: i === 0 ? -5.6 : -2 - i * 14, on: i === 0 ? -99 : Tfe - 0.1 + i * 0.09 }));
export const encienden = FAROLAS.slice(1, 12).map((f) => f.on);

// dónde va la persona (z) y su paso
const VEL = 2.6;
const andado = (t) => { const a = Math.max(0, t - Tsigue); const arr = Math.min(a, 0.6); return VEL * (arr * arr / 1.2 + Math.max(0, a - 0.6)); };
const zp = (t) => -2.6 - andado(t);
const fase = (t) => andado(t) * 2.3;

const camPos = k.claves([[f8.inicio, 0], [Tsigue, 0.15], [Tdios, 0.55], [Tcon + 0.4, 1], [Tamen + 0.6, 1.55], [FIN, 1.6]]);
// luciérnagas: chispas cálidas que suben despacio a los lados del camino desde «sigue adelante»
const azF = k.azar(515);
const CHISPAS = Array.from({ length: 70 }, () => ({ x: (azF() < 0.5 ? -1 : 1) * (1.8 + azF() * 3), z: -4 - azF() * 40, y0: azF() * 1.2, v: 0.25 + azF() * 0.4, f: azF() * 6.28, t0: Tsigue - 0.2 + azF() * 1.2 }));
function cam(t) {
  const z = zp(t), u = camPos(t);
  const pos = [mz(1.3, 0.5, Math.min(1, u)), mz(2.2, 13, u / 1.6), z + mz(4.6, 15, u / 1.6)];
  const mira = [mz(-0.2, 0, u), mz(1.3, 0, u / 1.6), z - mz(3, 34, u / 1.6)];
  return k.mira(pos, mira);
}
const pr = (c, X) => k.proyecta(c, X);

export function dibuja(g, t) {
  const c = cam(t);
  const alba = su(tr(t, Tdios - 0.6, FIN));
  // el cielo y el horizonte
  const H = pr(c, [0, 0, c.p[2] - 3000]);
  const hy = H ? H.y : 600;
  const cg = g.createLinearGradient(0, hy - 1100, 0, hy);
  cg.addColorStop(0, k.mezColor("#07080d", "#1d1830", alba)); cg.addColorStop(0.7, k.mezColor("#120f16", "#6a3a3a", alba)); cg.addColorStop(1, k.mezColor("#21170F", "#f2a65a", alba));
  g.fillStyle = cg; g.fillRect(0, 0, 1080, Math.max(0, hy + 2));
  g.fillStyle = "#07080d"; g.fillRect(0, 0, 1080, Math.max(0, hy - 1100));
  if (alba > 0) { k.brillo(g, 540, hy + 10, 900 * (0.5 + alba), "255,190,120", 0.9 * alba); k.luzCalida(g, 540, hy, 1100, 0.6 * alba, "255,170,110"); }
  // las estrellas, que se apagan con el alba
  const az = k.azar(12);
  for (let i = 0; i < 120; i++) { const x = az() * 1080, y = az() * Math.max(0, hy - 60), s = 1 + az() * 2; g.fillStyle = `rgba(240,235,255,${(0.2 + 0.5 * az()) * (1 - alba)})`; g.fillRect(x, y, s, s); }
  // el suelo
  const sg = g.createLinearGradient(0, hy, 0, 1920);
  sg.addColorStop(0, k.mezColor("#1a1410", "#4a3020", alba)); sg.addColorStop(0.25, "#120d0a"); sg.addColorStop(1, "#080605");
  g.fillStyle = sg; g.fillRect(0, hy, 1080, 1920 - hy);
  // el camino
  const zc = c.p[2] - 0.8;
  const q = [[-1.5, 0, zc], [1.5, 0, zc], [1.5, 0, -600], [-1.5, 0, -600]].map((X) => pr(c, X));
  if (q.every(Boolean)) {
    const pg = g.createLinearGradient(0, hy, 0, 1920); pg.addColorStop(0, k.mezColor("#3a2c22", "#c08a5a", alba)); pg.addColorStop(1, "#4a3a2e");
    g.fillStyle = pg; g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); g.fill();
  }
  // las farolas, de lejos a cerca, con su charco de luz
  const cosas = [];
  for (const f of FAROLAS) {
    const base = pr(c, [f.x, 0, f.z]), arriba = pr(c, [f.x, 6.5, f.z]), luz = pr(c, [f.x * 0.82, 6.2, f.z]);
    if (!base || !arriba) continue;
    let on = k.entra(tr(t, f.on, f.on + 0.3));
    if (f.on < 0) on = 1 + 0.18 * Math.sin(Math.PI * 2 * tr(t, Tresp - 0.05, Tfe - 0.2)) * (1 - tr(t, Tfe - 0.2, Tfe));
    const cerca = su(tr(luz ? luz.z : 0, 1.6, 4.5));
    cosas.push({ z: base.z, dibuja() {
      const charco = pr(c, [f.x * 0.55, 0, f.z]);
      if (charco && on > 0) { g.save(); g.translate(charco.x, charco.y); g.scale(1, 0.35); k.luzCalida(g, 0, 0, k.tamano(6.5, charco.z), 0.9 * on); g.restore(); }
      g.strokeStyle = "#2a2420"; g.lineWidth = Math.max(1, k.tamano(0.13, base.z)); g.beginPath(); g.moveTo(base.x, base.y); g.lineTo(arriba.x, arriba.y); g.lineTo(luz.x, luz.y); g.stroke();
      const r = Math.max(2, k.tamano(0.32, luz.z));
      g.fillStyle = on > 0.05 ? `rgba(255,226,170,${0.4 + 0.6 * on})` : "#3a332e"; g.beginPath(); g.arc(luz.x, luz.y + r * 0.6, r, 0, Math.PI * 2); g.fill();
      if (on > 0) { k.brillo(g, luz.x, luz.y + r, Math.min(320, k.tamano(3.2, luz.z)), "255,214,150", 0.8 * on * cerca); k.luzCalida(g, luz.x, luz.y + r * 3, Math.min(700, k.tamano(5, luz.z)), 0.5 * on); }
    } });
  }
  // la persona y, desde «Dios», la figura de luz a su lado
  const z = zp(t), ph = fase(t);
  const pie = pr(c, [0, 0, z]), cab = pr(c, [0, 1.85, z]);
  if (pie && cab) cosas.push({ z: pie.z - 0.01, dibuja() { m.deEspaldas(g, pie.x, pie.y, (pie.y - cab.y) / 500, ph, 1, m.ROJO, CINE.ambarRgb); } });
  const dios = su(tr(t, Tdios - 0.15, Tdios + 0.6));
  if (dios > 0) {
    const pie2 = pr(c, [1.25, 0, z + 0.15]), cab2 = pr(c, [1.25, 1.95, z + 0.15]);
    if (pie2 && cab2) cosas.push({ z: pie2.z, dibuja() {
      const esc = (pie2.y - cab2.y) / 500;
      k.brillo(g, pie2.x, (pie2.y + cab2.y) / 2, (pie2.y - cab2.y) * 2.2, "255,226,170", 0.9 * dios);
      g.save(); g.globalCompositeOperation = "lighter";
      m.deEspaldas(g, pie2.x, pie2.y, esc, ph + Math.PI * 0.1, 0.75 * dios, "#ffd9a0");
      g.restore();
    } });
  }
  for (const s of CHISPAS) {
    const a = t - s.t0;
    if (a <= 0) continue;
    const y = s.y0 + a * s.v, P = pr(c, [s.x + Math.sin(t * 1.3 + s.f) * 0.3, y, s.z]);
    if (!P || P.z < 1) continue;
    const al = su(tr(a, 0, 0.6)) * (0.6 + 0.4 * Math.sin(t * 3 + s.f)) * (1 - su(tr(y, 3, 5)));
    cosas.push({ z: P.z, dibuja() { k.brillo(g, P.x, P.y, Math.min(60, k.tamano(0.5, P.z)), "255,200,120", al); } });
  }
  k.deLejosACerca(cosas);
  m.velo(g, alba);
  k.vineta(g, 0.6); k.grano(g, t, 0.07);
}

// los pasos: cada vez que el paso cruza el suelo
export const pasos = [];
for (let t = Tsigue; t < FIN - 0.1; t += 1 / 60) if (Math.floor(fase(t) / Math.PI) !== Math.floor(fase(t - 1 / 60) / Math.PI)) pasos.push(t);
