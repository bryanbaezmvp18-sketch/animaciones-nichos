// Las piezas de «Tu propio proceso». Ella es la figura de frente (k.figura) con la chaqueta roja.
import * as k from "#kit";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, celular, amanecer, salaDia, lluvia } = mi;
export const { oscuro, camaNoche, colina } = si;
const HOMBRE = { tipo: "hombre" };

// ---------------------------------------------------------------- una figura pequeña dentro de una escena
const fig = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { t, esc, sombra: false, ...o });

// ---------------------------------------------------------------- las ilustraciones de las publicaciones de los demás
export const ESCENAS = {
  suenos(g, t, w, h) { // un escenario con luces: alguien cumple su sueño
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#2a1c48"); bg.addColorStop(1, "#7a3a6a"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { const x = (i * 97) % w, y = (i * 53) % (h * 0.6); k.brillo(g, x, y, 20, "255,236,200", 0.5 + 0.5 * Math.sin(t * 3 + i)); }
    k.rayosLuz(g, t, w / 2, -50, 0, 400, h + 100, 0.7);
    g.fillStyle = "#1a1028"; g.fillRect(0, h * 0.82, w, h * 0.18);
    fig(g, t, w / 2, h * 0.86, 0.62, { ...HOMBRE, cara: "ríe", pose: "manos al cielo", luz: 1 });
    confeti(g, t, 0, 0, w, h, 1);
  },
  casa(g, t, w, h) {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#8ac8f0"); bg.addColorStop(1, "#e8f0d0"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "#7aa84a"; g.fillRect(0, h * 0.78, w, h * 0.22);
    g.fillStyle = "#f2e6d0"; g.fillRect(w * 0.42, h * 0.32, w * 0.5, h * 0.48); g.fillStyle = "#c8603a"; g.beginPath(); g.moveTo(w * 0.38, h * 0.34); g.lineTo(w * 0.67, h * 0.12); g.lineTo(w * 0.96, h * 0.34); g.closePath(); g.fill();
    g.fillStyle = "#6a4428"; g.fillRect(w * 0.62, h * 0.56, w * 0.1, h * 0.24); g.fillStyle = "#9ad0f0"; g.fillRect(w * 0.48, h * 0.42, w * 0.1, h * 0.1); g.fillRect(w * 0.77, h * 0.42, w * 0.1, h * 0.1);
    fig(g, t, w * 0.2, h * 0.92, 0.5, { ...HOMBRE, cara: "feliz", pose: "saluda", giro: 0.3 });
    fig(g, t, w * 0.33, h * 0.92, 0.48, { tipo: "mujer", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878" }, cara: "ríe", pose: "sostiene", giro: 0.3 });
    // la llave
    g.save(); g.translate(w * 0.27, h * 0.52 + Math.sin(t * 4) * 6); g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fill(); g.fillRect(14, -6, 50, 12); g.fillRect(50, 6, 8, 14); g.restore();
    k.brillo(g, w * 0.27, h * 0.52, 120, "255,226,170", 0.8);
  },
  familia(g, t, w, h) {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#f2b070"); bg.addColorStop(1, "#f6e0b0"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    k.brillo(g, w * 0.5, h * 0.4, 500, "255,226,170", 0.8);
    g.fillStyle = "#c88a5a"; g.fillRect(0, h * 0.84, w, h * 0.16);
    fig(g, t, w * 0.3, h * 0.92, 0.55, { ...HOMBRE, cara: "feliz", pose: "en la cintura", giro: 0.2 });
    fig(g, t, w * 0.7, h * 0.92, 0.52, { tipo: "mujer", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" }, cara: "ríe", pose: "manos al pecho", giro: -0.2 });
    fig(g, t, w * 0.5, h * 0.92, 0.55, { tipo: "nina", cara: "ríe", pose: "brazos abiertos" });
    for (let i = 0; i < 5; i++) corazon(g, w * (0.2 + i * 0.15), h * 0.25 - ((t * 60 + i * 40) % 120), 18, 0.8);
  },
  metas(g, t, w, h) {
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#4a7ac8"); bg.addColorStop(1, "#f2c890"); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = "#5a6a7a"; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w, h); g.closePath(); g.fill();
    g.fillStyle = "#eef2f6"; g.beginPath(); g.moveTo(w * 0.4, h * 0.42); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w * 0.6, h * 0.42); g.lineTo(w * 0.53, h * 0.39); g.lineTo(w * 0.47, h * 0.43); g.closePath(); g.fill();
    // la bandera que ondea
    g.strokeStyle = "#3a2a20"; g.lineWidth = 5; g.beginPath(); g.moveTo(w * 0.56, h * 0.33); g.lineTo(w * 0.56, h * 0.1); g.stroke();
    g.fillStyle = "#C9372C"; g.beginPath(); g.moveTo(w * 0.56, h * 0.1); for (let i = 0; i <= 10; i++) g.lineTo(w * 0.56 + i * 9, h * 0.1 + 12 + Math.sin(t * 8 + i * 0.6) * 5); for (let i = 10; i >= 0; i--) g.lineTo(w * 0.56 + i * 9, h * 0.1 + 52 + Math.sin(t * 8 + i * 0.6) * 5); g.closePath(); g.fill();
    fig(g, t, w * 0.46, h * 0.34, 0.3, { ...HOMBRE, ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878" }, cara: "feliz", pose: "manos al cielo" });
  },
};

// una publicación de redes, con su foto y los corazones que suben
export function publicacion(g, t, x, y, s, escena, likes = 0, nombre = 0) {
  const W = 860, H = 1080;
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-W / 2, -H / 2);
  g.fillStyle = "rgba(0,0,0,0.45)"; k.redondo(g, 14, 22, W, H, 34); g.fill();
  g.fillStyle = "#fbf8f2"; k.redondo(g, 0, 0, W, H, 34); g.fill();
  const col = ["#5f84bb", "#e0a040", "#2F6F6A", "#8a5a8c"][nombre % 4];
  g.fillStyle = col; g.beginPath(); g.arc(70, 70, 36, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3a2a20"; k.redondo(g, 124, 50, 260, 20, 10); g.fill(); g.fillStyle = "#b8ab98"; k.redondo(g, 124, 82, 170, 14, 7); g.fill();
  g.save(); g.beginPath(); g.rect(30, 130, W - 60, 780); g.clip(); g.translate(30, 130); ESCENAS[escena](g, t, W - 60, 780); g.restore();
  // los iconos y el contador de «me gusta»
  corazon(g, 70, 975, 30, 1, "#C9372C");
  g.fillStyle = "#3a2a20"; g.font = "800 40px Figtree"; g.textAlign = "left"; g.fillText(`${Math.floor(likes).toLocaleString("es")}`, 118, 990);
  g.strokeStyle = "#3a2a20"; g.lineWidth = 6; g.beginPath(); g.arc(300, 970, 26, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "#b8ab98"; k.redondo(g, 50, 1030, 520, 16, 8); g.fill();
  g.restore();
}

export function corazon(g, x, y, r, al = 1, color = "#ef6a6a") {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(r / 50, r / 50); g.fillStyle = color;
  g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-70, -10, -40, -70, 0, -30); g.bezierCurveTo(40, -70, 70, -10, 0, 40); g.fill(); g.restore();
}

// corazones que suben (los «me gusta» de los demás)
export function corazonesSuben(g, t, x, y, u) {
  const az = k.azar(21);
  for (let i = 0; i < 14; i++) { const d = az() * 0.7, v = tr(u, d, d + 0.35); if (v <= 0 || v >= 1) continue; corazon(g, x + (az() - 0.5) * 400 + Math.sin(t * 4 + i) * 20, y - v * 600, 26 + az() * 20, Math.sin(Math.PI * v)); }
}

// el confeti de celebración
export function confeti(g, t, x0, y0, w, h, al = 1, t0 = 0) {
  if (al <= 0.003) return;
  const az = k.azar(17), cols = ["#F2A65A", "#C9372C", "#ffd9a0", "#4f9690", "#f08aaa", "#5f84bb"];
  g.save(); g.globalAlpha = al;
  for (let i = 0; i < 90; i++) {
    const v = 120 + az() * 220, x = x0 + az() * w + Math.sin(t * 2 + i) * 30, y = y0 + ((az() * h + (t - t0) * v) % (h + 40)) - 20;
    g.save(); g.translate(x, y); g.rotate(t * (2 + az() * 4) + i); g.fillStyle = cols[i % cols.length]; g.fillRect(-9, -5, 18, 10); g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- la comparación: arriba la vida de otros, abajo la suya
export function comparacion(g, t, u, sep = 1) {
  g.fillStyle = "#0a0808"; g.fillRect(0, 0, 1080, 1920);
  const corte = 1040;
  // arriba: los demás, de fiesta y con luz
  g.save(); g.beginPath(); g.rect(0, 0, 1080, corte - 10); g.clip();
  ESCENAS.familia(g, t, 1080, corte); confeti(g, t, 0, 0, 1080, corte, 0.8);
  g.restore();
  // abajo: ella, sola, en gris, mirando el celular
  g.save(); g.beginPath(); g.rect(0, corte + 10, 1080, 1920 - corte); g.clip();
  const bg = g.createLinearGradient(0, corte, 0, 1920); bg.addColorStop(0, "#2a2a30"); bg.addColorStop(1, "#141418"); g.fillStyle = bg; g.fillRect(0, corte, 1080, 1920 - corte);
  const s = ella(g, t, 540, corte + 400, 1.3, { cara: k.expresion("cansada", "triste", u), pose: { izq: [-40, 160], der: [40, 160] }, semilla: 2 });
  celular(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 50, 1.2);
  g.restore();
  g.fillStyle = "#e8dccb"; g.fillRect(0, corte - 10, 1080 * sep, 20);
}

// ---------------------------------------------------------------- las etiquetas que le pegan y se caen
export function etiqueta(g, texto, x, y, rot, pega, cae, tache = 0) {
  if (pega <= 0.003 || cae >= 1) return;
  const e = k.entra ? su(pega) : pega;
  g.save(); g.translate(x + cae * 80, y + cae * cae * 900); g.rotate(rot + cae * 1.2); g.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); g.globalAlpha = e * (1 - su(tr(cae, 0.6, 1)));
  g.font = "800 64px Figtree"; const w = g.measureText(texto).width + 60;
  g.fillStyle = "rgba(0,0,0,0.4)"; k.redondo(g, -w / 2 + 8, -48, w, 96, 14); g.fill();
  g.fillStyle = "#efe6d6"; k.redondo(g, -w / 2, -56, w, 96, 14); g.fill();
  g.fillStyle = "#3a2a20"; g.textAlign = "center"; g.fillText(texto, 0, 14);
  if (tache > 0) { g.strokeStyle = "#C9372C"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-w / 2 + 20, 0); g.lineTo(-w / 2 + 20 + (w - 40) * su(tache), 0); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- el capullo que se abre en mariposa
export function capullo(g, t, x, y, s, abre = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (abre < 0.6) {
    g.save(); g.globalAlpha = 1 - su(tr(abre, 0.3, 0.6)); g.rotate(Math.sin(t * 5) * 0.05 * (0.3 + abre));
    const cg = g.createLinearGradient(-40, 0, 40, 0); cg.addColorStop(0, "#8a7a5a"); cg.addColorStop(1, "#c8b88a"); g.fillStyle = cg;
    g.beginPath(); g.ellipse(0, 0, 44, 90, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(90,70,40,0.5)"; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-40, i * 30); g.quadraticCurveTo(0, i * 30 + 12, 40, i * 30); g.stroke(); }
    g.restore();
  }
  const m = su(tr(abre, 0.35, 1));
  if (m > 0) {
    const bate = Math.abs(Math.sin(t * 7)) * 0.5 + 0.5;
    g.save(); g.translate(0, -m * 60); g.scale(m, m);
    for (const sd of [-1, 1]) {
      g.save(); g.scale(sd * bate, 1);
      const wg = g.createLinearGradient(0, -100, 140, 60); wg.addColorStop(0, "#F2A65A"); wg.addColorStop(1, "#C9372C"); g.fillStyle = wg;
      g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(60, -140, 170, -110, 130, -10); g.bezierCurveTo(110, 20, 40, 10, 0, 0); g.fill();
      g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(70, 10, 120, 70, 70, 100); g.bezierCurveTo(40, 110, 10, 60, 0, 10); g.fill();
      g.fillStyle = "rgba(255,240,210,0.7)"; g.beginPath(); g.arc(80, -60, 14, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    g.fillStyle = "#2a1a12"; g.beginPath(); g.ellipse(0, 10, 10, 60, 0, 0, Math.PI * 2); g.fill();
    g.restore();
    k.brillo(g, 0, -m * 60, 260, "255,214,150", 0.6 * m);
  }
  g.restore();
}

// ---------------------------------------------------------------- el jardín: cada flor florece a su tiempo
export function flor(g, t, x, suelo, alto, abre, color, s = 1) {
  g.save(); g.translate(x, suelo); g.scale(s, s);
  const h = alto * (0.4 + 0.6 * Math.min(1, abre * 1.5 + 0.3)), bal = Math.sin(t * 1.5 + x) * 0.04;
  g.rotate(bal);
  g.strokeStyle = "#4a7a3a"; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, -h / 2, 0, -h); g.stroke();
  g.fillStyle = "#5a8a44"; g.beginPath(); g.ellipse(18, -h * 0.4, 30, 12, -0.5, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(-18, -h * 0.6, 28, 11, 0.5, 0, Math.PI * 2); g.fill();
  g.translate(0, -h);
  const a = su(abre);
  if (a < 0.15) { g.fillStyle = "#6a9a4a"; g.beginPath(); g.ellipse(0, 0, 18, 30, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = color; g.beginPath(); g.ellipse(0, -14, 10, 14, 0, 0, Math.PI * 2); g.fill(); }
  else { const n = 7; g.fillStyle = color; for (let i = 0; i < n; i++) { g.save(); g.rotate((i / n) * Math.PI * 2 + t * 0.2); g.beginPath(); g.ellipse(0, -38 * a, 20 * a, 40 * a, 0, 0, Math.PI * 2); g.fill(); g.restore(); } g.fillStyle = "#f2c84a"; g.beginPath(); g.arc(0, 0, 18 * a, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
export const FLORES = [[140, 380, "#ef6a8a", 0.0], [300, 460, "#F2A65A", 0.18], [460, 340, "#b384e0", 0.42], [620, 430, "#ef6a6a", 0.08], [780, 390, "#f2e06a", 0.6], [940, 470, "#6ab0ef", 0.3]];
export function jardin(g, t, c, u, solo = -1, luzSolo = 0) {
  conCam(g, c, (g) => {
    const bg = g.createLinearGradient(0, 0, 0, 1700); bg.addColorStop(0, "#8ac0e0"); bg.addColorStop(1, "#f6e6c0"); g.fillStyle = bg; g.fillRect(-1500, -1500, 4080, 3300);
    k.brillo(g, 860, 520, 400, "255,236,190", 0.8);
    g.fillStyle = "#6a4a30"; g.fillRect(-1500, 1680, 4080, 2000); g.fillStyle = "#7aa84a"; g.fillRect(-1500, 1650, 4080, 40);
    FLORES.forEach(([x, alto, col, d], i) => {
      const ab = i === solo ? 0.05 : su(tr(u, d, d + 0.35));
      flor(g, t, x, 1680, alto, ab, col, 1.3);
      if (i === solo && luzSolo > 0) { k.brillo(g, x, 1680 - alto * 0.55 * 1.3, 260, "255,214,150", luzSolo); }
    });
  });
}

// ---------------------------------------------------------------- el libro «MI HISTORIA»
export function libroHistoria(g, t, x, y, s, brillo = 0, titulo = "MI HISTORIA") {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.06);
  g.fillStyle = "#5a2418"; k.redondo(g, -150, -200, 300, 400, 14); g.fill();
  g.fillStyle = "#7a3424"; k.redondo(g, -140, -200, 290, 400, 12); g.fill();
  g.fillStyle = "#efe4cc"; g.fillRect(150, -190, 10, 380);
  g.strokeStyle = "#e8b84a"; g.lineWidth = 5; g.strokeRect(-115, -170, 230, 340);
  g.fillStyle = "#f2d088"; g.font = "800 40px Figtree"; g.textAlign = "center";
  const ps = titulo.split(" "); ps.forEach((p, i) => g.fillText(p, 0, -20 + i * 50 - (ps.length - 1) * 25));
  g.restore();
  if (brillo > 0) { k.brillo(g, x, y, 420 * s, "255,214,150", brillo); k.luzCalida(g, x, y, 600 * s, 0.7 * brillo); }
}

// la estantería del fondo
export function estanteria(g, t) {
  oscuro(g, "#3a2418", "#120a06");
  for (let j = 0; j < 5; j++) {
    const y = 560 + j * 300; g.fillStyle = "#4a2e1e"; g.fillRect(60, y, 960, 24);
    const az = k.azar(30 + j); let x = 80;
    while (x < 1000) { const w = 34 + az() * 40, h = 150 + az() * 100; g.fillStyle = ["#5a3a6a", "#3a5a6a", "#6a3a2a", "#4a6a3a", "#6a5a2a"][Math.floor(az() * 5)]; g.fillRect(x, y - h, w - 4, h); x += w; }
  }
}

// ---------------------------------------------------------------- los pequeños logros: estrellitas doradas con su dibujo
const LOGRO = {
  libro: (g) => { g.fillStyle = "#7a3424"; g.fillRect(-26, -20, 52, 40); g.fillStyle = "#efe4cc"; g.fillRect(-2, -20, 4, 40); },
  planta: (g) => { g.fillStyle = "#a0502c"; g.fillRect(-18, 2, 36, 22); g.fillStyle = "#5a8a44"; g.beginPath(); g.ellipse(-10, -10, 10, 18, -0.5, 0, Math.PI * 2); g.ellipse(10, -12, 10, 18, 0.5, 0, Math.PI * 2); g.fill(); },
  corazon: (g) => corazon(g, 0, 0, 26, 1, "#ef6a6a"),
  llave: (g) => { g.fillStyle = "#c8962c"; g.beginPath(); g.arc(-12, 0, 12, 0, Math.PI * 2); g.fill(); g.fillRect(-2, -4, 32, 8); g.fillRect(20, 4, 6, 10); },
  taza: (g) => { g.fillStyle = "#efe6d6"; g.fillRect(-20, -16, 32, 34); g.strokeStyle = "#efe6d6"; g.lineWidth = 6; g.beginPath(); g.arc(14, 0, 10, -1.2, 1.2); g.stroke(); },
  check: (g) => { g.strokeStyle = "#4f9690"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.moveTo(-18, 0); g.lineTo(-4, 14); g.lineTo(20, -14); g.stroke(); },
};
export function logros(g, t, cx, cy, u, lista = ["libro", "planta", "corazon", "llave", "taza", "check"]) {
  lista.forEach((l, i) => {
    const a = su(tr(u, i * 0.12, i * 0.12 + 0.3)); if (a <= 0) return;
    const ang = -Math.PI * 0.98 + (i / (lista.length - 1)) * Math.PI * 0.96, r = 400;
    const x = cx + Math.cos(ang) * r * 1.05, y = cy + Math.sin(ang) * r * 0.85 + Math.sin(t * 2 + i) * 10, s = 0.6 + 0.4 * a + 0.15 * Math.max(0, Math.sin((u - i * 0.12) * 12)) * (1 - a);
    k.brillo(g, x, y, 200, "255,214,150", 0.6 * a);
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a;
    g.fillStyle = "#f2d088"; g.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? 34 : 70, aa = -Math.PI / 2 + (j / 10) * Math.PI * 2; g.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } g.closePath(); g.fill();
    g.fillStyle = "#3a2418"; g.beginPath(); g.arc(0, 4, 36, 0, Math.PI * 2); g.fill();
    g.scale(0.9, 0.9); LOGRO[l](g);
    g.restore();
  });
}

// ---------------------------------------------------------------- la casa de enfrente, vista por su ventana
export function ventanaVecino(g, t, brilla = 1) {
  oscuro(g, "#1c1a2a", "#07060c");
  // la pared de su cuarto con la ventana grande
  g.fillStyle = "#2a2230"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.beginPath(); g.rect(160, 420, 760, 860); g.clip();
  const bg = g.createLinearGradient(0, 420, 0, 1280); bg.addColorStop(0, "#0e1430"); bg.addColorStop(1, "#2a2448"); g.fillStyle = bg; g.fillRect(160, 420, 760, 860);
  // la casa de enfrente, iluminada
  g.fillStyle = "#3a3040"; g.fillRect(300, 780, 480, 500); g.fillStyle = "#2a2230"; g.beginPath(); g.moveTo(270, 790); g.lineTo(540, 620); g.lineTo(810, 790); g.closePath(); g.fill();
  for (const [wx, wy] of [[360, 860], [600, 860], [360, 1060], [600, 1060]]) { g.fillStyle = `rgba(255,214,150,${0.8 * brilla})`; g.fillRect(wx, wy, 120, 120); k.brillo(g, wx + 60, wy + 60, 160, "255,214,150", 0.6 * brilla); }
  g.fillStyle = "#2a2230"; for (const [wx, wy] of [[360, 860], [600, 860]]) { /* siluetas en las ventanas */ g.beginPath(); g.arc(wx + 60, wy + 50, 18, 0, Math.PI * 2); g.fill(); g.fillRect(wx + 40, wy + 66, 40, 54); }
  confeti(g, t, 300, 620, 480, 300, 0.5 * brilla);
  g.restore();
  g.strokeStyle = "#4a3a46"; g.lineWidth = 26; g.strokeRect(160, 420, 760, 860); g.lineWidth = 14; g.beginPath(); g.moveTo(540, 420); g.lineTo(540, 1280); g.stroke();
  g.fillStyle = "#4a3a46"; g.fillRect(130, 1280, 820, 34);
}

export { HOMBRE };
