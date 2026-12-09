import { v } from "#voz";
import { apaga } from "./video/planos/08-apaga.js";
import { enciende } from "./video/planos/16-fe.js";
import { toma } from "./video/planos/19-manos.js";
import { momentos as r } from "./video/tierra.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones: cada barrido y cada zoom con su aire; cada destello, una subida grave
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("y"), "barrido al cielo");
barrido(f(2).t("senal"), "barrido a la ventana");
pon("aire", f(2).t("milagro") - 0.25, { db: -12, vel: 1.2, que: "gira deprisa al reloj" });
barrido(f(2).t("pero"), "barrido a la vela");
destello(f(5).t("dios"), "destello: nace la luz");
zoom(f(6).inicio, "zoom a la tierra");
barrido(f(6).t("dios"), "barrido a las raíces");
barrido(f(7).t("debajo"), "barrido arriba con el brote");
destello(f(8).inicio, "destello: florece");
barrido(f(9).t("ves"), "barrido a la ventana");
zoom(f(11).inicio, "zoom a las manos");

// lo que pasa en cada plano
pon("aire", 0.02, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara sale del ojo" });
pon("sube", 1.1, { db: -16, que: "suben las palabras" });
pon("aprieta", f(1).t("fuerzas"), { db: -14, que: "golpe de zoom: aprieta las manos" });
pon("sube", f(1).t("y") + 0.6, { db: -15, vel: 0.85, que: "las palabras al cielo" });
pon("aire", f(1).t("responde"), { ancla: "empieza", db: -17, vel: 0.4, que: "se deshacen" });
pon("cristal", f(2).t("llorado") + 0.86, { db: -16, vel: 1.4, que: "la lágrima cae en las manos" });
for (let t = f(2).t("milagro") + 0.15; t < f(2).t("pero") - 0.1; t += 0.11) pon("tic", t, { db: -17, lp: 6000, que: "el reloj corre" });
pon("clic", f(2).t("igual") + 0.02, { db: -14, que: "todo se para (golpe de zoom)" });
pon("aire", f(3).inicio + 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "su cara" });
pon("aire", f(3).t("dios") - 0.2, { ancla: "empieza", db: -17, vel: 0.45, que: "mira arriba" });
pon("golpe", f(3).t("olvidaste"), { db: -17, lp: 2500, que: "golpe de zoom" });
pon("aire", apaga - 0.05, { db: -14, vel: 1.6, que: "se apaga la vela" });
pon("aire", apaga + 1.0, { ancla: "empieza", db: -20, vel: 0.35, que: "el humo" });
pon("papel", f(5).t("silencio"), { db: -19, vel: 0.7, que: "aparece SILENCIO" });
pon("aire", f(5).t("ausencia") - 0.4, { ancla: "empieza", db: -13, vel: 0.5, que: "se aleja: la mano de luz" });
pon("aire", f(6).t("mientras") - 0.1, { ancla: "empieza", db: -12, vel: 0.5, que: "baja bajo la tierra" });
pon("sube", r.Ttrab, { db: -14, que: "crecen las raíces de luz" });
for (const t of [r.Ttrab + 0.9, r.Ttrab + 1.8]) pon("desliza", t, { db: -19, vel: 0.8, que: "más raíces" });
pon("clic", r.Tsem, { db: -14, que: "la semilla (golpe de zoom)" });
pon("cruje", r.Tcrece + 0.05, { db: -15, vel: 1.3, que: "la semilla se abre" });
pon("tierra", r.Tantes + 0.1, { db: -12, que: "rompe la tierra" });
pon("cruje", r.Tarbol + 0.4, { db: -18, vel: 0.7, que: "el árbol crece" });
for (let i = 0; i < 4; i++) pon("clic", r.Tbend - 0.4 + i * 0.18, { db: -18 - i, vel: 1.1 + i * 0.05, que: "flores de luz" });
pon("aire", enciende - 0.02, { db: -14, vel: 1.6, que: "se enciende la vela" });
pon("clic", enciende, { db: -15, que: "la llama" });
pon("aire", f(10).inicio + 0.3, { ancla: "empieza", db: -17, vel: 0.6, que: "a sus manos" });
pon("sube", f(10).t("orando"), { db: -15, que: "suben las palabras" });
pon("sube", f(10).t("confiando"), { db: -16, vel: 0.9, que: "siguen subiendo" });
pon("aire", f(11).t("eso"), { ancla: "empieza", db: -19, vel: 0.4, que: "la mano tiembla" });
pon("estallido", toma, { db: -12, lp: 1400, reves: true, que: "baja la mano de luz" });
pon("golpe", toma + 0.02, { db: -14, lp: 3000, que: "la toma (golpe de zoom)" });
pon("clic", f(12).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
