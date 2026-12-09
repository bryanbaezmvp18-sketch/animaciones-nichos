// Las piezas de «Señor, bendice a los abuelitos que viven solos». Fotos 3D semirrealistas (en ../fotos) de la misma
// abuelita, el mismo abuelo y el mismo nieto, en la misma casa; aquí se les da el movimiento de cámara y la luz.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadImage } from "@napi-rs/canvas";
import * as k from "#kit";
const { suave: su, tramo: tr, mez: mz } = k;

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../fotos");
const FOTOS = new Map();
for (const f of fs.readdirSync(DIR).filter((x) => /\.(png|jpe?g)$/i.test(x))) FOTOS.set(f.replace(/\.(png|jpe?g)$/i, ""), await loadImage(fs.readFileSync(path.join(DIR, f))));

// ---------------------------------------------------------------- una foto a pantalla completa con su cámara
// u: avance del plano (0..1); cam: { z0, z1, x0, x1, y0, y1 } en píxeles de pantalla (desplazamiento del centro).
export function foto(g, nombre, u, cam = {}, { sepia = 0, oscuro = 0, frio = 0, calido = 0, t = 0 } = {}) {
  const img = FOTOS.get(nombre); if (!img) throw new Error(`No hay foto «${nombre}»`);
  const e = su(u), z = mz(cam.z0 ?? 1.04, cam.z1 ?? 1.12, e), dx = mz(cam.x0 ?? 0, cam.x1 ?? 0, e), dy = mz(cam.y0 ?? 0, cam.y1 ?? 0, e);
  const resp = 1 + 0.004 * Math.sin(t * 1.3); // la cámara "respira"
  const s = Math.max(1080 / img.width, 1920 / img.height) * z * resp, w = img.width * s, h = img.height * s;
  g.drawImage(img, 540 - w / 2 + dx, 960 - h / 2 + dy, w, h);
  if (sepia > 0) { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(160,110,60,${sepia})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (frio > 0) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(120,150,210,${frio})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (calido > 0) { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(255,180,90,${calido})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (oscuro > 0) { g.fillStyle = `rgba(8,6,12,${oscuro})`; g.fillRect(0, 0, 1080, 1920); }
}

// ---------------------------------------------------------------- polvo flotando en la luz de la ventana
export function polvo(g, t, { x = 760, y = 700, r = 500, n = 40, al = 1 } = {}) {
  if (al <= 0.003) return;
  const az = k.azar(11);
  for (let i = 0; i < n; i++) {
    const px = x + (az() - 0.5) * r * 2 + Math.sin(t * 0.3 + i) * 30, py = y + (az() - 0.5) * r * 2 - ((t * (8 + az() * 10) + az() * 400) % 400) + 200;
    k.brillo(g, px, py, 3 + az() * 5, "255,236,200", al * (0.3 + 0.5 * az()) * (0.6 + 0.4 * Math.sin(t * 2 + i)));
  }
}

// ---------------------------------------------------------------- un velo arriba para que se lean los subtítulos
export const velo = (g, al = 0.55) => { const vg = g.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, `rgba(10,8,12,${al})`); vg.addColorStop(1, "rgba(10,8,12,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 700); };

// ---------------------------------------------------------------- anillos de un teléfono que suena
export function suena(g, t, x, y, al = 1) {
  if (al <= 0.003) return;
  for (let i = 0; i < 3; i++) { const v = ((t * 1.4 + i / 3) % 1); g.save(); g.strokeStyle = `rgba(255,230,180,${al * (1 - v) * 0.8})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 40 + v * 160, -Math.PI * 0.85, -Math.PI * 0.15); g.stroke(); g.restore(); }
}
