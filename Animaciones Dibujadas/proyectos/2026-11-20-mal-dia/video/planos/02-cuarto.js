// «Sé que estás cansado… mil pensamientos. Quizás hoy lloraste en silencio… ya no podías más… Pero recuerda algo:
// Dios no se ha olvidado de ti. Él conoce tus lágrimas, tus preocupaciones y esas batallas que nadie más puede ver.»
// Un solo sitio, el cuarto, y una sola cámara que va de una cosa a otra con la voz:
// - «Sé que estás cansado»: la persona encorvada al borde de la cama, la lámpara encendida.
// - «sonríes por fuera»: la cámara va al celular de la mesita: «¿Todo bien?» y la respuesta «¡Sí, todo bien!» con
//   una carita que sonríe.
// - «por dentro… mil pensamientos»: la cámara sube a la cabeza, que se vuelve translúcida con una tormenta oscura
//   dentro; alrededor giran notas («¿y si no alcanza?», «no puedo más»…) que en «mil» se multiplican.
// - «lloraste en silencio»: una lágrima cae del ojo y la cámara baja con ella hasta las manos, donde salpica.
// - «ya no podías más»: la cámara se aleja; la lámpara se apaga despacio y la persona se encoge en la oscuridad.
// - «Dios»: un haz de luz cálida cae desde arriba sobre ella; «de ti»: levanta la cabeza.
// - «lágrimas»: suben gotas de luz por el haz; «preocupaciones»: las notas suben y se vuelven chispas de oro;
//   «batallas»: en el pecho, un nudo oscuro que la luz envuelve y deshace en «ver».
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
const f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5);
export const desde = (vv) => vv.frase(2).inicio;

const Tcans = f2.t("cansado"), Thay = f2.t("hay"), Tsonr = f2.t("sonries"), Tfuera = f2.t("fuera"), Tpero = f2.t("pero");
const Tdentro = f2.t("dentro"), Tlucha = f2.t("luchando"), Tmil = f2.t("mil"), Tpens = f2.t("pensamientos");
const Tllor = f3.t("lloraste"), Tsil = f3.t("silencio"), Tquiz2 = f3.t("quizas", 2), Tya = f3.t("ya"), Tmas = f3.t("mas");
const Tdios = f4.t("dios"), Tolv = f4.t("olvidado"), Tti = f4.t("ti");
const Tlag = f5.t("lagrimas"), Tpreo = f5.t("preocupaciones"), Tbat = f5.t("batallas"), Tnadie = f5.t("nadie"), Tver = f5.t("ver");
const Tfin = v.frase(6).inicio;
export const momentos = { Tsonr, Tfuera, Tmil, Tsil, Tdios, Tti, Tlag, Tpreo, Tbat, Tver };

// dónde quedan la cabeza, el ojo y las manos (se mide una vez, sin dibujar)
const medir = k.lienzo(4, 4).getContext("2d");
const pose = (t) => ({
  enc: mz(0.72, 1, su(tr(t, Tya, Tmas + 0.3))) * (1 - 0.25 * su(tr(t, Tdios, Tti + 0.4))),
  alza: su(tr(t, Tolv - 0.2, Tti + 0.5)),
});
const geo = (t) => m.sentada(medir, m.CADERA[0], m.CADERA[1], 1, pose(t));
const G0 = geo(f2.inicio), GL = geo(Tllor);

// ---------------------------------------------------------------- la cámara: { x, y, z }
const T_tear0 = Tllor - 0.05, T_tear1 = Tsil + 0.08;
const camX = k.claves([[f2.inicio, 600], [Tcans + 0.3, 610], [Thay, 640], [Tsonr - 0.1, m.CELULAR[0] - 30], [Tfuera + 0.3, m.CELULAR[0] - 30], [Tdentro + 0.3, G0.cabeza[0]], [Tpens, G0.cabeza[0] + 10], [T_tear0, GL.ojo[0] - 30], [T_tear1, GL.manos[0] - 40], [Tquiz2 + 0.2, GL.manos[0] - 60], [Tmas + 0.2, 600], [Tdios, 590], [Tti + 0.3, 600], [Tlag + 0.4, 610], [Tpreo + 0.5, 620], [Tbat, 620], [Tver, 600], [Tfin, 600]]);
const camY = k.claves([[f2.inicio, 1130], [Tcans + 0.3, 1120], [Thay, 1110], [Tsonr - 0.1, m.CELULAR[1] - 30], [Tfuera + 0.3, m.CELULAR[1] - 32], [Tdentro + 0.3, G0.cabeza[1] - 60], [Tpens, G0.cabeza[1] - 70], [T_tear0, GL.ojo[1] + 60], [T_tear1, GL.manos[1] - 40], [Tquiz2 + 0.2, GL.manos[1] - 80], [Tmas + 0.2, 1080], [Tdios, 1060], [Tti + 0.3, 1000], [Tlag + 0.4, 980], [Tpreo + 0.5, 1000], [Tbat, 1060], [Tver, 1050], [Tfin, 1050]]);
const camZ = k.claves([[f2.inicio, 1.32], [Tcans + 0.3, 1.42], [Thay, 1.5], [Tsonr - 0.1, 5.2], [Tfuera + 0.3, 5.4], [Tdentro + 0.3, 2.5], [Tpens, 2.7], [T_tear0, 2.9], [T_tear1, 2.6], [Tquiz2 + 0.2, 2.2], [Tmas + 0.2, 1.4], [Tdios, 1.45], [Tti + 0.3, 1.5], [Tlag + 0.4, 1.45], [Tpreo + 0.5, 1.4], [Tbat, 1.8], [Tver, 1.75], [Tfin, 1.72]]);
const cam = (t) => ({ x: camX(t), y: camY(t), z: camZ(t) });
const aplica = (g, c) => { g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };

// ---------------------------------------------------------------- los pensamientos
const FRASES = ["¿y si no alcanza?", "no puedo más", "todo me sale mal", "¿qué voy a hacer?", "nadie me entiende", "estoy cansado", "¿por qué a mí?", "las cuentas"];
const azN = k.azar(808);
const NOTAS = Array.from({ length: 46 }, (_, i) => ({
  texto: i < FRASES.length ? FRASES[i] : "", a0: azN() * 6.283, vel: 0.35 + azN() * 0.35, R: 140 + azN() * 110, alto: (azN() - 0.4) * 180,
  t0: i < 3 ? Tlucha + i * 0.12 : i < FRASES.length ? Tlucha + 0.35 + (i - 3) * 0.1 : Tmil + (i - FRASES.length) * 0.022,
  gira: (azN() - 0.5) * 0.5, w: i < FRASES.length ? 0.85 + azN() * 0.3 : 0.5 + azN() * 0.3,
}));
function nota(g, x, y, esc, rot, texto, al, oro = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc); g.globalAlpha *= al;
  g.font = "700 26px Figtree";
  const w = texto ? g.measureText(texto).width + 36 : 70, h = texto ? 50 : 40;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 14; g.shadowOffsetY = 6;
  g.fillStyle = k.mezColor(CINE.crema, "#ffd58a", oro); g.fillRect(-w / 2, -h / 2, w, h);
  g.shadowColor = "rgba(0,0,0,0)";
  if (texto) { g.fillStyle = "#2a211c"; g.textAlign = "center"; g.fillText(texto, 0, 9); }
  else { g.strokeStyle = "rgba(42,33,28,0.5)"; g.lineWidth = 3; for (let l = -8; l <= 8; l += 8) { g.beginPath(); g.moveTo(-24, l); g.lineTo(24 - (l + 8) * 1.2, l); g.stroke(); } }
  g.restore();
}
// cada nota: dónde está en el segundo t (gira alrededor de la cabeza; desde «preocupaciones», sube por el haz)
function notaEn(n, t, C) {
  const a = n.a0 + (t - n.t0) * n.vel * 1.6;
  const sube = su(tr(t, Tpreo - 0.1 + n.a0 * 0.05, Tpreo + 1.4 + n.a0 * 0.08));
  const x = C[0] + Math.cos(a) * n.R * (1 + sube * 0.3), y = C[1] + n.alto + Math.sin(a) * n.R * 0.35 - sube * (900 + n.R * 2);
  return { x, y, prof: Math.sin(a), sube };
}

// ---------------------------------------------------------------- las lágrimas de luz y el nudo del pecho
const azG = k.azar(91);
const GOTAS = Array.from({ length: 9 }, (_, i) => ({ dx: (azG() - 0.5) * 120, t0: Tlag - 0.25 + i * 0.13, v: 380 + azG() * 260, s: 9 + azG() * 6, osc: azG() * 6 }));
const NUDO = Array.from({ length: 7 }, () => Array.from({ length: 9 }, () => [(azG() - 0.5) * 110, (azG() - 0.5) * 110]));

function lagrima(g, x, y, s, al = 1) {
  g.save(); g.globalAlpha *= al;
  const gr = g.createRadialGradient(x - s * 0.3, y - s * 0.2, 0, x, y, s * 1.3);
  gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.4, "rgba(190,215,240,0.75)"); gr.addColorStop(1, "rgba(120,160,210,0.25)");
  g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - s * 2); g.quadraticCurveTo(x + s, y - s * 0.4, x + s, y + s * 0.2); g.arc(x, y + s * 0.2, s, 0, Math.PI); g.quadraticCurveTo(x - s, y - s * 0.4, x, y - s * 2); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const c = cam(t);
  const luz = 1 - 0.97 * su(tr(t, Tya - 0.1, Tmas + 0.35));
  const haz = su(tr(t, Tdios - 0.12, Tdios + 0.7));
  const ambiente = 0.55 * su(tr(t, Tdios + 0.1, Tti + 0.6));
  const p = pose(t);

  g.save(); aplica(g, c);
  m.cuarto(g, t, Math.max(luz, ambiente * 0.6));
  // el celular: se enciende y llega el chat
  const enc = su(tr(t, Thay, Thay + 0.3)) * (1 - su(tr(t, Tdentro, Tdentro + 0.6)));
  m.celular(g, t, enc);

  // las notas de detrás de la cabeza
  const C = geo(t).cabeza;
  const notasDe = (detras) => {
    for (const n of NOTAS) {
      if (t < n.t0) continue;
      const q = notaEn(n, t, C);
      if ((q.prof < 0) !== detras && q.sube < 0.05) continue;
      if (q.sube >= 0.05 && detras) continue;
      const llega = k.entra(tr(t, n.t0, n.t0 + 0.35));
      const apaga = Math.max(1 - su(tr(t, Tpens + 0.35, Tllor - 0.15)), su(tr(t, Tpreo - 0.35, Tpreo + 0.05)));
      if (apaga <= 0.005) continue;
      const vaLuz = su(tr(q.sube, 0.4, 1));
      const esc = (0.75 + 0.25 * (q.prof + 1) / 2) * n.w * llega * (1 - 0.6 * vaLuz);
      const al = (0.55 + 0.45 * (q.prof + 1) / 2) * Math.min(1, apaga) * (1 - vaLuz);
      if (al > 0.01) nota(g, q.x, q.y, esc, n.gira + Math.sin(t + n.a0) * 0.1, n.texto, al, su(tr(q.sube, 0.1, 0.5)));
      if (vaLuz > 0 && vaLuz < 1) k.brillo(g, q.x, q.y, 90 * (1 - vaLuz) + 20, "255,214,150", vaLuz * (1 - vaLuz) * 3);
    }
  };
  notasDe(true);

  // la persona (la cabeza, aparte: se vuelve translúcida con la tormenta dentro)
  const lx = haz > 0.3 ? 0.3 : 1, ly = haz > 0.3 ? -1 : -0.6;
  const s = m.sentada(g, m.CADERA[0], m.CADERA[1], 1, { ...p, luz: [lx, ly], sinCabeza: true });
  const trans = su(tr(t, Tdentro - 0.1, Tdentro + 0.4)) * (1 - su(tr(t, Tpens + 0.5, Tllor - 0.2)));
  m.dibujaCabeza(g, s.cabeza[0], s.cabeza[1], s.r, lx, ly, 1, 1 - 0.62 * trans);
  if (trans > 0.01) {
    // la tormenta de dentro: trazos oscuros que giran
    g.save(); g.beginPath(); g.arc(s.cabeza[0], s.cabeza[1], s.r * 0.95, 0, Math.PI * 2); g.clip();
    g.strokeStyle = `rgba(60,20,24,${0.85 * trans})`; g.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const a = t * (1.8 + i * 0.3) + i;
      g.beginPath(); g.ellipse(s.cabeza[0], s.cabeza[1], s.r * (0.3 + i * 0.1), s.r * (0.18 + i * 0.07), a, 0, Math.PI * 1.6); g.stroke();
    }
    g.restore();
    g.strokeStyle = `rgba(${CINE.ambarRgb},${0.5 * trans})`; g.lineWidth = 3; g.beginPath(); g.arc(s.cabeza[0], s.cabeza[1], s.r, 0, Math.PI * 2); g.stroke();
  }

  // el nudo del pecho: oscuro en «batallas», la luz lo envuelve y lo deshace en «ver»
  const nudo = su(tr(t, Tbat - 0.2, Tbat + 0.3)), deshace = su(tr(t, Tnadie, Tver + 0.25));
  if (nudo > 0.01) {
    const [px, py] = s.pecho;
    g.save(); g.globalAlpha = nudo;
    const og = g.createRadialGradient(px, py, 0, px, py, 110); og.addColorStop(0, `rgba(10,6,8,${0.75 * (1 - deshace)})`); og.addColorStop(1, "rgba(10,6,8,0)");
    g.fillStyle = og; g.beginPath(); g.arc(px, py, 110, 0, Math.PI * 2); g.fill();
    g.lineWidth = 4; g.lineJoin = "round";
    NUDO.forEach((l, i) => {
      g.strokeStyle = k.mezColor("#1a0e10", "#ffd58a", deshace);
      g.beginPath();
      l.forEach(([x, y], j) => { const r = 1 + deshace * 1.6; const a = t * 0.9 + i; const X = px + (x * Math.cos(a * 0.2) - y * Math.sin(a * 0.2)) * r, Y = py + (x * Math.sin(a * 0.2) + y * Math.cos(a * 0.2)) * r; j ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.globalAlpha = nudo * (1 - deshace * 0.85); g.stroke();
    });
    g.restore();
    if (deshace > 0) k.brillo(g, px, py, 260, "255,214,150", Math.sin(deshace * Math.PI) * 0.9 + deshace * 0.3);
  }
  notasDe(false);

  // la lágrima: del ojo a las manos
  const u = tr(t, T_tear0, T_tear1);
  if (u > 0 && u < 1) {
    const forma = su(tr(t, T_tear0 - 0.5, T_tear0));
    const caida = u * u;
    const x = mz(GL.ojo[0], GL.manos[0], caida * 0.9), y = mz(GL.ojo[1] + 18, GL.manos[1] - 10, caida);
    lagrima(g, x, y, 15 * (0.6 + 0.4 * forma)); k.brillo(g, x, y, 60, "200,225,255", 0.5);
  } else if (t < T_tear0 && t > T_tear0 - 0.5) {
    lagrima(g, GL.ojo[0], GL.ojo[1] + 18, 15 * (0.6 + 0.4 * su(tr(t, T_tear0 - 0.5, T_tear0))));
  }
  const sal = tr(t, T_tear1, T_tear1 + 0.45);
  if (sal > 0 && sal < 1) {
    g.save(); g.strokeStyle = `rgba(210,230,250,${0.9 * (1 - sal)})`; g.lineWidth = 2.5;
    for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 6), r = 8 + 40 * k.entra(sal); g.beginPath(); g.moveTo(GL.manos[0] + Math.cos(a) * r * 0.5, GL.manos[1] - 12 + Math.sin(a) * r * 0.5); g.lineTo(GL.manos[0] + Math.cos(a) * r, GL.manos[1] - 12 + Math.sin(a) * r); g.stroke(); }
    g.restore();
  }

  // las lágrimas de luz que suben por el haz
  for (const d of GOTAS) {
    const w = tr(t, d.t0, d.t0 + 2.6);
    if (w <= 0 || w >= 1) continue;
    const x = s.manos[0] - 40 + d.dx + Math.sin(t * 2 + d.osc) * 14, y = s.manos[1] - 40 - w * d.v * 2.6;
    const al = su(tr(w, 0, 0.15)) * (1 - su(tr(w, 0.65, 1)));
    lagrima(g, x, y, d.s, al);
    k.brillo(g, x, y, 70, "255,226,170", al * 0.8);
  }

  // la luz: la lámpara y el haz de arriba
  m.luzCuarto(g, luz);
  if (haz > 0.003) {
    g.save(); g.globalCompositeOperation = "lighter";
    const hx = 640, top = -300, bot = 1460, w0 = 170, w1 = 560 * (0.5 + 0.5 * haz);
    const hg = g.createLinearGradient(0, top, 0, bot);
    hg.addColorStop(0, `rgba(255,226,170,${0.55 * haz})`); hg.addColorStop(0.7, `rgba(242,166,90,${0.28 * haz})`); hg.addColorStop(1, `rgba(242,166,90,${0.1 * haz})`);
    g.fillStyle = hg; g.beginPath(); g.moveTo(hx - w0, top); g.lineTo(hx + w0, top); g.lineTo(hx + w1, bot); g.lineTo(hx - w1, bot); g.closePath(); g.fill();
    // motas de polvo en el haz
    const az = k.azar(5);
    for (let i = 0; i < 90; i++) {
      const yy = (az() * 1700 + t * (20 + az() * 30)) % 1700 + top + 50, ww = mz(w0, w1, (yy - top) / (bot - top));
      const xx = hx + (az() - 0.5) * 2 * ww * 0.85, sz = 1.5 + az() * 3;
      g.fillStyle = `rgba(255,236,200,${(0.3 + 0.4 * az()) * haz})`; g.fillRect(xx, yy, sz, sz);
    }
    g.restore();
    k.luzCalida(g, 640, 1200, 700, ambiente);
  }
  g.restore();

  // el chat del celular, en pantalla, pegado al celular (se lee grande)
  if (enc > 0.01) {
    const P = [540 + (m.CELULAR[0] - c.x) * c.z, 960 + (m.CELULAR[1] - c.y) * c.z], sc = c.z;
    g.save(); g.translate(P[0], P[1]); g.scale(sc, sc); g.globalAlpha = enc;
    const msg1 = k.entra(tr(t, Thay + 0.15, Thay + 0.45)), msg2 = k.entra(tr(t, Tsonr - 0.05, Tsonr + 0.25)), cara = k.entra(tr(t, Tfuera - 0.05, Tfuera + 0.3));
    g.font = "700 15px Figtree";
    if (msg1 > 0) { g.globalAlpha = enc * msg1; g.fillStyle = "#2b2a31"; k.redondo(g, -22, -44 + 8 * (1 - msg1), 34, 16, 6); g.fill(); g.fillStyle = CINE.crema; g.font = "700 6.5px Figtree"; g.fillText("¿Todo bien?", -19, -33 + 8 * (1 - msg1)); }
    if (msg2 > 0) { g.globalAlpha = enc * msg2; g.fillStyle = CINE.naranja; k.redondo(g, -12, -22 + 8 * (1 - msg2), 36, 16, 6); g.fill(); g.fillStyle = "#1a120d"; g.font = "800 6.5px Figtree"; g.fillText("¡Sí, todo bien!", -10, -11 + 8 * (1 - msg2)); }
    if (cara > 0) {
      g.globalAlpha = enc * cara; const cx = 15, cy = 6, r = 8 * cara;
      g.fillStyle = "#ffcf4a"; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#3a2a10"; g.beginPath(); g.arc(cx - 3, cy - 2, 1.1, 0, 7); g.arc(cx + 3, cy - 2, 1.1, 0, 7); g.fill();
      g.strokeStyle = "#3a2a10"; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy + 0.5, 4, 0.2, Math.PI - 0.2); g.stroke();
    }
    g.restore();
  }

  k.vineta(g, 0.62); k.grano(g, t, 0.07);
}
