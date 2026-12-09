import { v } from "#voz";
import { llega } from "./video/planos/01-lluvia.js";
import { momentos as c } from "./video/planos/02-cuarto.js";
import { momentos as d } from "./video/planos/03-dias.js";
import { rompe, vuelve, brilla } from "./video/planos/04-cuenco.js";
import { momentos as w, encienden, pasos } from "./video/planos/05-camino.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f2 = v.frase(2);

// la caída bajo la lluvia y la llegada a la ventana
pon("aire", 0.02, { ancla: "empieza", db: -11, vel: 0.55, que: "la cámara cae entre los edificios" });
pon("aire", 1.0, { ancla: "empieza", db: -13, vel: 0.7, que: "sigue cayendo" });
pon("empujon", llega - 0.05, { db: -13, vel: 0.8, que: "frena en la ventana" });
// el cuarto
pon("aire", f2.inicio + 0.5, { ancla: "empieza", db: -17, vel: 0.5, que: "la cámara se acerca" });
pon("aviso", f2.t("hay") + 0.2, { db: -14, que: "llega el mensaje" });
pon("toque", c.Tsonr, { db: -14, que: "responde «¡Sí, todo bien!»" });
pon("clic", c.Tfuera + 0.02, { db: -15, que: "la carita" });
pon("aire", f2.t("dentro") - 0.1, { ancla: "empieza", db: -15, vel: 0.6, que: "sube a la cabeza" });
pon("papel", f2.t("luchando"), { db: -15, que: "las primeras notas" });
pon("papel", c.Tmil + 0.05, { db: -12, vel: 0.9, que: "mil notas" });
pon("papel", c.Tmil + 0.35, { db: -15, vel: 1.1, que: "más notas" });
pon("papel", f2.t("pensamientos") + 0.3, { db: -17, vel: 0.8, que: "las notas se van" });
pon("aire", v.frase(3).t("lloraste") - 0.1, { ancla: "empieza", db: -16, vel: 0.55, que: "la cámara baja con la lágrima" });
pon("aprieta", v.frase(3).t("mas") + 0.1, { db: -17, vel: 0.8, que: "se encoge" });
pon("aire", v.frase(3).t("ya") - 0.2, { ancla: "empieza", db: -18, vel: 0.4, que: "la lámpara se apaga" });
pon("cristal", c.Tsil + 0.1, { db: -14, vel: 1.4, que: "la lágrima salpica" });
pon("aire", v.frase(3).t("quizas", 2), { ancla: "empieza", db: -15, vel: 0.5, que: "la cámara se aleja, la lámpara se apaga" });
pon("estallido", c.Tdios + 0.1, { db: -12, lp: 1400, reves: true, que: "el haz de luz cae" });
pon("aire", c.Tti, { ancla: "empieza", db: -16, vel: 0.6, que: "levanta la cabeza" });
pon("sube", c.Tlag, { db: -14, que: "las lágrimas de luz suben" });
pon("sube", c.Tpreo + 0.2, { db: -13, vel: 0.9, que: "las notas suben y se vuelven oro" });
pon("golpe-hondo", c.Tbat, { db: -15, que: "el nudo del pecho" });
pon("estallido", c.Tver + 0.2, { db: -14, lp: 1400, reves: true, que: "la luz deshace el nudo" });
// los días
pon("clic", d.Tdia, { db: -15, que: "la casilla de hoy" });
pon("aire", d.Tvida - 0.2, { ancla: "empieza", db: -11, vel: 0.55, que: "la cámara se aleja" });
for (let i = 0; i < 6; i++) pon("tic", d.Tvida + 0.1 + i * 0.12, { db: -18 - i, lp: 6000, que: "se encienden los días" });
// el cuenco
pon("cristal", rompe, { db: -9, vel: 0.8, que: "el cuenco se rompe" });
pon("roca", rompe + 0.05, { db: -14, vel: 1.3, que: "los trozos" });
pon("cristal", vuelve, { db: -13, vel: 1.1, que: "los trozos vuelven a su sitio" });
pon("sube", brilla, { db: -12, que: "el oro brilla" });
// el camino
pon("aire", w.Tresp + 0.1, { ancla: "empieza", db: -16, vel: 0.45, que: "la luz respira" });
encienden.slice(0, 6).forEach((t, i) => pon("clic", t + 0.15, { db: -15 - i * 1.5, vel: 0.9 + i * 0.04, que: "se enciende una farola" }));
pasos.forEach((t, i) => pon("tierra", t, { db: -21, vel: 1.2 + (i % 2) * 0.1, que: "un paso" }));
pon("sube", w.Tdios, { db: -12, vel: 0.8, que: "aparece la figura de luz" });
pon("aire", w.Tcon, { ancla: "empieza", db: -14, vel: 0.45, que: "la cámara sube" });
pon("estallido", w.Tamen + 0.5, { db: -15, lp: 1400, reves: true, que: "el amanecer se abre" });

export default e;
