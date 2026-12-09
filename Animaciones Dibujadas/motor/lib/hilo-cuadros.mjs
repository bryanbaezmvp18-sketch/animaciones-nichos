// Un hilo del equipo de pool.mjs: abre el proyecto una vez y dibuja los fotogramas que le pidan.
import { parentPort, workerData } from "node:worker_threads";
import { dibujar, preparar, reducir } from "./cuadro.mjs";
import { abrir } from "./proyecto.mjs";

const W = 90, H = 160;
let proy, est;
try {
  proy = await abrir(workerData.dir, { apertura: workerData.apertura });
  est = preparar(proy);
  parentPort.postMessage({ listo: true });
} catch (e) { parentPort.postMessage({ error: String(e.stack || e) }); }

const cuando = (t) => Math.max(0, Math.min(proy.duracion - 1 / 120, t));

parentPort.on("message", (lote) => {
  try {
    const res = [], mover = [];
    for (const p of lote) {
      if (p.tipo === "gris") {
        dibujar(proy, est, cuando(p.t), { subtitulos: false });
        const d = reducir(est.lienzo, W, H), out = new Float32Array(W * H);
        for (let i = 0; i < W * H; i++) out[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
        res.push(out); mover.push(out.buffer);
      } else if (p.tipo === "franja") {
        dibujar(proy, est, cuando(p.t), { subtitulos: false });
        const d = est.g.getImageData(170, 318, 740, 164).data;
        let s = 0;
        for (let i = 0; i < d.length; i += 16) s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        res.push(s / (d.length / 16));
      } else {
        dibujar(proy, est, cuando(p.t), { subtitulos: p.subtitulos !== false });
        const out = reducir(est.lienzo, p.w, p.h);
        res.push(out); mover.push(out.buffer);
      }
    }
    parentPort.postMessage({ res }, mover);
  } catch (e) { parentPort.postMessage({ error: String(e.stack || e) }); }
});
