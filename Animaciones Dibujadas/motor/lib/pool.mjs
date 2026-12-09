// Un equipo de hilos que dibujan fotogramas a la vez, uno por núcleo del procesador (menos uno, para el sistema).
// Cada hilo abre el proyecto una vez y luego dibuja lo que se le pida; los pedidos se reparten a quien quede libre.
//
//   const pool = await crearPool(dir, { apertura });
//   const res = await pool.pedir([{ t, tipo: "rgba", w, h, subtitulos }, { t, tipo: "gris" }, { t, tipo: "franja" }]);
//   await pool.cerrar();
//
// tipo "rgba": el fotograma en pequeño (w × h, RGBA); "gris": 90 × 160 en grises, sin subtítulos (para medir el
// movimiento); "franja": lo claro que está el fondo detrás del subtítulo (un número de 0 a 255).
import { Worker } from "node:worker_threads";
import { availableParallelism, cpus } from "node:os";

export const nucleos = () => Math.max(1, (availableParallelism?.() ?? cpus().length) - 1);

export async function crearPool(dir, { apertura = null, hilos } = {}) {
  const n = Math.max(1, Number(hilos || nucleos()));
  const hilosVivos = [], libres = [], cola = [];
  const listos = [];
  for (let i = 0; i < n; i++) {
    const w = new Worker(new URL("./hilo-cuadros.mjs", import.meta.url), { workerData: { dir, apertura } });
    listos.push(new Promise((ok, mal) => {
      w.once("message", (m) => (m.listo ? ok() : mal(new Error(m.error || "hilo sin arrancar"))));
      w.once("error", mal);
    }));
    hilosVivos.push(w);
  }
  await Promise.all(listos);
  for (const w of hilosVivos) {
    w.on("error", (e) => { console.error(e); process.exit(1); });
    libres.push(w);
  }
  const reparte = () => {
    while (libres.length && cola.length) {
      const w = libres.pop(), tarea = cola.shift();
      w.once("message", (m) => {
        if (m.error) tarea.mal(new Error(m.error)); else tarea.ok(m.res);
        libres.push(w); reparte();
      });
      w.postMessage(tarea.lote);
    }
  };
  return {
    hilos: n,
    // reparte la lista en lotes pequeños (para que todos los hilos acaben a la vez) y devuelve los resultados en orden
    async pedir(lista) {
      const tam = Math.max(1, Math.min(12, Math.ceil(lista.length / (n * 4))));
      const lotes = [];
      for (let i = 0; i < lista.length; i += tam) lotes.push(lista.slice(i, i + tam));
      const partes = await Promise.all(lotes.map((lote) => new Promise((ok, mal) => { cola.push({ lote, ok, mal }); reparte(); })));
      return partes.flat();
    },
    async cerrar() { await Promise.all(hilosVivos.map((w) => w.terminate())); },
  };
}
