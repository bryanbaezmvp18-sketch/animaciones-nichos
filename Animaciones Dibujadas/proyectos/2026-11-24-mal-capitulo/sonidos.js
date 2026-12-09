import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("hoy"), "barrido a la lista");
barrido(f(2).t("que", 2), "barrido a su cara");
zoom(f(2).t("y"), "zoom a la ventana");
destello(f(4).inicio, "destello: la llama");
barrido(f(5).inicio, "barrido a las veces que cayó");
destello(f(5).t("y"), "destello: se levanta");
barrido(f(6).inicio, "barrido a la escalera");
destello(f(6).t("pero"), "destello: la compañía");
barrido(f(7).inicio, "barrido a la tormenta");
barrido(f(7).t("y"), "barrido al camino");
barrido(f(8).t("seca"), "barrido: sigue");
zoom(f(9).inicio, "zoom al libro");
zoom(f(3).inicio, "zoom a la ventana");

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara se aleja de la llama" });
pon("aire", 1.1, { ancla: "empieza", db: -17, vel: 0.4, que: "el viento de la lluvia" });
for (let i = 0; i < 5; i++) pon("papel", f(1).t("cosas") + 0.05 + i * 0.28, { db: -16 - (i % 2) * 2, vel: 1.3, que: "se tacha un plan" });
pon("aire", f(2).inicio + 0.2, { ancla: "empieza", db: -18, vel: 0.4, que: "cansada" });
pon("cristal", f(2).t("llorado") + 0.4, { db: -17, vel: 1.5, que: "una lágrima" });
pon("sube", f(2).t("oraciones") - 0.4, { db: -16, que: "suben las palabras" });
pon("aire", f(2).t("respuesta"), { ancla: "empieza", db: -17, vel: 0.4, que: "se pierden" });
pon("aire", f(3).inicio + 0.1, { ancla: "empieza", db: -19, vel: 0.35, que: "la lluvia en el cristal" });
pon("aire", f(4).t("mal") - 0.1, { ancla: "empieza", db: -12, vel: 0.7, que: "el viento casi apaga la llama" });
pon("toque", f(4).t("perder"), { db: -15, que: "la cubre con la mano" });
pon("sube", f(4).t("fe") - 0.1, { db: -11, que: "la llama crece" });
for (const [w, n] of [["veces", 1], ["pensaste", 1], ["seguir", 1]]) pon("tierra", f(5).t(w) + 0.05, { db: -16, vel: 0.8, que: "otra vez en el suelo" });
pon("aire", f(5).t("aqui"), { ancla: "empieza", db: -14, vel: 0.6, que: "se levanta" });
pon("golpe", f(5).t("pie"), { db: -13, lp: 2500, que: "de pie" });
pon("tierra", f(5).t("luchando") + 0.3, { db: -15, que: "un paso al frente" });
for (let t = f(6).inicio + 0.2; t < f(7).inicio - 0.1; t += 0.55) pon("madera", t, { db: -19, vel: 1.3, que: "escalones" });
pon("sube", f(6).t("compania") - 0.2, { db: -13, que: "la figura de luz" });
pon("aire", f(7).inicio + 0.2, { ancla: "empieza", db: -12, vel: 0.5, que: "la tormenta" });
pon("estallido", f(7).t("tormenta") + 0.1, { db: -16, lp: 900, que: "un trueno lejano" });
pon("sube", f(7).t("siempre") - 0.1, { db: -12, que: "se abren las nubes" });
for (let t = f(7).t("y") + 0.2; t < f(8).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "camina" });
pon("clic", f(7).t("futuro"), { db: -16, que: "el horizonte se enciende" });
pon("aire", f(8).t("levanta") - 0.1, { ancla: "empieza", db: -16, vel: 0.5, que: "levanta la mirada" });
pon("aire", f(8).t("lagrimas") - 0.2, { ancla: "empieza", db: -18, vel: 0.6, que: "se seca las lágrimas" });
for (let t = f(8).t("sigue") + 0.1; t < f(9).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "echa a andar" });
pon("papel", f(9).t("capitulo") + 0.1, { db: -11, vel: 0.9, que: "se pasa la página" });
pon("sube", f(9).t("historia"), { db: -15, que: "la página nueva brilla" });
for (let i = 0; i < 8; i++) pon("desliza", f(10).inicio + 0.1 + i * 0.28, { db: -20, vel: 1.6, que: "la luz escribe" });
pon("clic", f(11).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
