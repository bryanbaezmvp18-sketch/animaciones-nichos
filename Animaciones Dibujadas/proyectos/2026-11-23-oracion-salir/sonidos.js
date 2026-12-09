import { v } from "#voz";
import { pasos } from "./video/planos/09-cada-paso.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("detente"), "barrido: se detiene");
destello(f(2).inicio, "destello: Señor");
barrido(f(2).t("la"), "barrido a la familia");
zoom(f(3).inicio, "zoom a la puerta");
zoom(f(4).inicio, "zoom: protégeme");
barrido(f(4).t("de", 2), "barrido al cruce");
barrido(f(5).inicio, "barrido a sus pasos");
barrido(f(5).t("cada", 2), "barrido al cartel");
barrido(f(5).t("cada", 3), "barrido a la puerta");
barrido(f(7).inicio, "barrido a la calle de noche");
zoom(f(8).inicio, "zoom: atardecer");
destello(f(9).inicio, "destello: la familia");
zoom(f(10).inicio, "zoom: la casa");

// lo que pasa
for (let t = 0.1; t < f(1).t("casa"); t += 0.45) pon("tierra", t, { db: -20, vel: 1.3, que: "pasos en casa" });
pon("enganche", f(1).t("casa") - 0.1, { db: -14, vel: 1.2, que: "toma las llaves" });
pon("clic", f(1).t("hoy"), { db: -15, que: "la mano en la puerta" });
pon("late", f(1).t("escucha"), { db: -15, que: "la mano al pecho" });
pon("sube", f(2).t("pongo"), { db: -14, que: "abre las manos; baja la luz" });
pon("sube", f(2).t("manos") - 0.2, { db: -12, vel: 0.9, que: "las manos de luz" });
pon("madera", f(3).t("espera"), { db: -15, vel: 0.9, que: "abre la puerta" });
pon("aire", f(3).t("afuera"), { ancla: "empieza", db: -15, vel: 0.5, que: "la niebla" });
for (let t = f(3).t("pero") + 0.2; t < f(4).inicio - 0.1; t += 0.48) pon("tierra", t, { db: -21, vel: 1.2, que: "camina" });
pon("sube", f(3).t("caminaras") - 0.2, { db: -14, que: "aparece la figura de luz" });
pon("sube", f(4).inicio + 0.2, { db: -13, vel: 0.8, que: "se forma la cúpula" });
pon("aire", f(4).t("de", 2) + 0.3, { ancla: "empieza", db: -12, vel: 0.9, que: "el auto se acerca" });
pon("golpe-hondo", f(4).t("accidentes") + 0.25, { db: -10, que: "el auto frena ante la luz" });
pon("aire", f(4).t("y") - 0.05, { ancla: "empieza", db: -13, vel: 0.8, que: "la cámara gira al callejón" });
pon("estallido", f(4).t("intenciones") + 0.1, { db: -14, lp: 1600, reves: true, que: "la luz hace retroceder a la sombra" });
pasos.forEach((t) => pon("clic", t, { db: -17, vel: 0.8, que: "una huella de luz" }));
pon("clic", f(5).t("decision") + 0.05, { db: -13, vel: 1.1, que: "se ilumina la flecha" });
pon("madera", f(5).t("puerta") - 0.05, { db: -15, vel: 1, que: "se abre la puerta" });
for (let t = f(6).inicio + 0.2; t < f(6).t("fuerzas"); t += 0.75) pon("madera", t, { db: -19, vel: 1.3, que: "escalones, despacio" });
pon("sube", f(6).t("fuerzas") - 0.1, { db: -12, que: "le entra la fuerza" });
for (let t = f(6).t("fuerzas") + 0.2; t < f(6).t("superarlas") + 0.3; t += 0.22) pon("madera", t, { db: -18, vel: 1.4, que: "sube deprisa" });
pon("aire", f(7).t("miedo") - 0.2, { ancla: "empieza", db: -18, vel: 0.4, que: "el miedo" });
pon("sube", f(7).t("recuerdame") - 0.2, { db: -13, que: "aparece la figura de luz" });
pon("late", f(7).t("solo"), { db: -14, que: "se calma" });
for (let t = f(8).inicio + 0.2; t < f(8).t("regresar"); t += 0.46) pon("tierra", t, { db: -20, vel: 1.2, que: "camina a casa" });
pon("madera", f(8).t("regresar") + 0.2, { db: -14, vel: 0.9, que: "se abre la puerta" });
for (let t = f(8).t("sano"); t < f(8).t("junto"); t += 0.2) pon("tierra", t, { db: -20, vel: 1.6, que: "el hijo corre" });
pon("aprieta", f(8).t("junto"), { db: -14, que: "el abrazo" });
pon("sube", f(9).t("presencia") - 0.2, { db: -13, que: "la luz los envuelve" });
for (let i = 0; i < 5; i++) pon("clic", f(9).t("bendicion") + i * 0.18, { db: -18 - i * 0.6, vel: 1.1 + i * 0.05, que: "chispas doradas" });
pon("sube", f(10).t("jesus") - 0.1, { db: -12, que: "la cruz de luz" });
pon("clic", f(10).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
