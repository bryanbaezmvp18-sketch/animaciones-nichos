import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
zoom(f(1).t("manana"), "zoom al calendario");
barrido(f(2).inicio, "barrido: se abraza");
barrido(f(2).t("fracasar"), "barrido al escritorio");
destello(f(2).t("perder"), "destello: la hija");
barrido(f(2).t("o"), "barrido: el plan");
zoom(f(3).inicio, "zoom: los pensamientos");
barrido(f(3).t("olvidas"), "barrido a la sala de día");
destello(f(4).inicio, "destello: escucha");
barrido(f(5).inicio, "barrido: arrodillada");
zoom(f(5).t("incluso"), "zoom a la cajita");
barrido(f(6).inicio, "barrido: las preguntas");
destello(f(7).inicio, "destello: el recuerdo");
barrido(f(7).t("fuerzas"), "barrido al amanecer");
barrido(f(8).inicio, "barrido: la nube");
zoom(f(9).inicio, "zoom: ora");
barrido(f(9).t("da"), "barrido al camino");
destello(f(10).inicio, "destello: el libro");
barrido(f(10).t("y"), "barrido: la sombra");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -16, vel: 0.6, que: "la cámara entra" });
for (let i = 0; i < 4; i++) pon("tic", 0.3 + i * 0.5, { db: -19, lp: 6000, vel: 1.1, que: "el reloj de la pared" });
pon("late", f(1).t("paz"), { db: -15, que: "pierde la paz" });
pon("papel", f(1).t("manana") + 0.15, { db: -13, vel: 0.9, que: "se arranca la hoja de HOY" });
pon("late", f(2).t("miedo"), { db: -16, que: "miedo" });
for (let i = 0; i < 5; i++) pon("papel", f(2).t("fracasar") + 0.05 + i * 0.12, { db: -18, vel: 1.4, que: "caen los papeles" });
pon("aire", f(2).t("amas"), { ancla: "empieza", db: -17, vel: 0.5, que: "la hija se deshace" });
pon("papel", f(2).t("salgan"), { db: -11, vel: 0.8, que: "el papel se rompe" });
pon("aire", f(2).t("esperas") - 0.2, { ancla: "empieza", db: -18, vel: 0.45, que: "la lluvia" });
for (let i = 0; i < 5; i++) pon("clic", f(3).inicio + 0.15 + i * 0.25, { db: -18 - (i % 2), vel: 1.1, que: "aparece un pensamiento" });
pon("toque", f(3).t("presente"), { db: -16, vel: 1.0, que: "el sol del presente" });
pon("sube", f(4).t("escucha") - 0.3, { db: -14, que: "baja la luz" });
pon("sube", f(5).t("preocupaciones") - 0.2, { db: -16, vel: 1.1, que: "las preocupaciones suben" });
for (let i = 0; i < 4; i++) pon("toque", f(5).t("preocupaciones") + 0.3 + i * 0.25, { db: -22, vel: 1.2, que: "se vuelven oro" });
pon("late", f(5).t("nunca"), { db: -16, que: "aprieta la cajita" });
pon("sube", f(5).t("contar") - 0.2, { db: -14, que: "la mano de luz" });
for (let i = 0; i < 4; i++) pon("clic", f(6).t("necesitas") + i * 0.35, { db: -20 - (i % 2), vel: 1.2, que: "aparecen preguntas" });
pon("aire", f(6).t("hoy"), { ancla: "empieza", db: -17, vel: 0.5, que: "caen las preguntas" });
pon("sube", f(7).t("sostuvo") - 0.3, { db: -16, que: "la mano la sostiene" });
pon("clic", f(7).t("ayer"), { db: -17, que: "AYER" });
pon("clic", f(7).t("fuerzas") + 0.05, { db: -16, que: "FUERZAS" });
pon("sube", f(7).t("manana") - 0.3, { db: -15, que: "sale el sol" });
pon("golpe-hondo", f(8).t("imaginar"), { db: -22, lp: 1200, que: "el trueno de la nube" });
pon("aire", f(8).t("peor"), { ancla: "empieza", db: -16, vel: 0.6, que: "niega y la nube se va" });
pon("late", f(9).inicio + 0.05, { db: -16, que: "ora" });
pon("sube", f(9).t("confia") - 0.2, { db: -15, que: "la luz la envuelve" });
for (let i = 0; i < 3; i++) pon("toque", f(9).t("paso") - 0.3 + i * 0.3, { db: -16 - i, vel: 1.1, que: "escalón de luz" });
pon("papel", f(10).inicio + 0.3, { db: -18, vel: 1.2, que: "pasan las páginas" });
pon("sube", f(10).t("escrito") - 0.2, { db: -14, que: "el libro se ilumina" });
pon("estallido", f(10).t("decidir"), { db: -17, lp: 1600, reves: true, que: "la sombra se deshace" });
pon("sube", f(10).t("historia") - 0.2, { db: -15, que: "abre los brazos" });
pon("clic", f(11).inicio + 0.03, { db: -16, que: "AMÉN" });

export default e;
