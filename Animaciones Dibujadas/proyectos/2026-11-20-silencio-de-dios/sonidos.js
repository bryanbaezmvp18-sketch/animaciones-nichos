import { v } from "#voz";
import { momentos as h } from "./video/oracion.js";
import { momentos as c } from "./video/planos/02-cuarto.js";
import { momentos as r } from "./video/planos/03-tierra.js";
import { enciende, momentos as w } from "./video/planos/04-ventana.js";
import { toma, momentos as f } from "./video/planos/05-manos.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// el hook: del ojo a las palabras que suben al cielo
pon("aire", 0.02, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara sale del ojo" });
pon("sube", 1.1, { db: -16, que: "suben las palabras" });
pon("aprieta", h.Tfuer, { db: -15, que: "aprieta las manos" });
pon("aire", h.Tsent - 0.05, { ancla: "empieza", db: -10, vel: 0.55, que: "la cámara sube con las palabras" });
pon("sube", h.Tsent + 0.6, { db: -15, vel: 0.85, que: "las palabras al cielo" });
pon("aire", h.Tresp, { ancla: "empieza", db: -17, vel: 0.4, que: "se deshacen" });
// el cuarto
pon("aire", c.Tllor, { ancla: "empieza", db: -16, vel: 0.6, que: "a su cara" });
pon("cristal", c.Tllor + 0.66, { db: -16, vel: 1.4, que: "la lágrima cae en las manos" });
pon("aire", c.Tsen - 0.1, { ancla: "empieza", db: -16, vel: 0.6, que: "a la ventana" });
pon("aire", c.Tmil - 0.2, { ancla: "empieza", db: -15, vel: 0.6, que: "se aleja al reloj" });
for (let t = c.Tmil + 0.1; t < c.Tigual - 0.25; t += 0.13) pon("tic", t, { db: -18, lp: 6000, que: "el reloj corre" });
pon("clic", c.Tigual + 0.02, { db: -15, que: "todo se para" });
pon("aire", v.frase(3).t("preguntas") - 0.1, { ancla: "empieza", db: -16, vel: 0.6, que: "a su cara" });
pon("aire", v.frase(3).t("dios") - 0.2, { ancla: "empieza", db: -18, vel: 0.45, que: "mira arriba" });
pon("aire", c.apaga - 0.05, { db: -15, vel: 1.6, que: "se apaga la vela" });
pon("aire", c.apaga + 1.1, { ancla: "empieza", db: -20, vel: 0.35, que: "el humo" });
pon("estallido", c.Tdios + 0.25, { db: -12, lp: 1400, reves: true, que: "nace la luz" });
pon("aire", c.Taus - 0.3, { ancla: "empieza", db: -13, vel: 0.5, que: "se aleja: la mano de luz" });
// la tierra
pon("aire", v.frase(6).t("mientras") - 0.1, { ancla: "empieza", db: -12, vel: 0.5, que: "baja bajo la tierra" });
pon("aire", v.frase(6).t("respuesta") + 0.1, { ancla: "empieza", db: -16, vel: 0.45, que: "sigue bajando" });
pon("sube", r.Ttrab, { db: -15, que: "crecen las raíces de luz" });
for (const t of [r.Ttrab + 0.9, r.Ttrab + 1.8, r.Ttrab + 2.7]) pon("desliza", t, { db: -19, vel: 0.8, que: "más raíces" });
pon("clic", r.Tsem, { db: -15, que: "la semilla" });
pon("cruje", r.Tcrece + 0.05, { db: -16, vel: 1.3, que: "la semilla se abre" });
pon("sube", v.frase(7).t("debajo"), { db: -14, que: "sube con el brote" });
pon("tierra", v.frase(7).t("antes") + 0.1, { db: -12, que: "rompe la tierra" });
pon("aire", r.Tarbol - 0.6, { ancla: "empieza", db: -12, vel: 0.5, que: "crece el árbol" });
pon("cruje", r.Tarbol + 0.6, { db: -18, vel: 0.7, que: "el árbol crece" });
pon("sube", r.Tbend - 0.6, { db: -13, vel: 0.9, que: "florece" });
for (let i = 0; i < 4; i++) pon("clic", r.Tbend - 0.4 + i * 0.18, { db: -18 - i, vel: 1.1 + i * 0.05, que: "flores de luz" });
// la ventana
pon("aire", enciende - 0.02, { db: -15, vel: 1.6, que: "se enciende la vela" });
pon("clic", enciende, { db: -16, que: "la llama" });
pon("aire", v.frase(9).t("ves") - 0.3, { ancla: "empieza", db: -17, vel: 0.6, que: "a la ventana" });
pon("aire", v.frase(10).t("sigue") - 0.1, { ancla: "empieza", db: -17, vel: 0.6, que: "a sus manos" });
pon("sube", w.Tor, { db: -15, que: "suben las palabras" });
pon("sube", w.Tconf, { db: -16, vel: 0.9, que: "siguen subiendo" });
// las manos
pon("aire", v.frase(11).inicio + 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "sube su mano" });
pon("aire", v.frase(11).t("eso"), { ancla: "empieza", db: -19, vel: 0.4, que: "la mano tiembla" });
pon("estallido", toma, { db: -12, lp: 1400, reves: true, que: "baja la mano de luz" });
pon("golpe", toma + 0.02, { db: -15, lp: 3000, que: "la toma" });
pon("aire", f.Tamen, { ancla: "empieza", db: -16, vel: 0.4, que: "se aleja" });

export default e;
