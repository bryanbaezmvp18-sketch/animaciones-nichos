import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
// barrido: un aire suave; zoom: una subida suave; destello: un toque claro de cristal con una subida muy baja.
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
zoom(f(1).t("detente"), "zoom: se detiene");
barrido(f(2).inicio, "barrido al reloj de arena");
barrido(f(2).t("tomamos"), "barrido al escritorio");
barrido(f(3).inicio, "barrido a los caminos");
barrido(f(3).t("y"), "barrido abajo: la nube");
zoom(f(4).inicio, "zoom al escritorio en calma");
destello(f(5).inicio, "destello: la brújula");
barrido(f(6).inicio, "barrido: ora");
barrido(f(6).t("paciencia") - 0.1, "barrido a la maceta");
barrido(f(6).t("valentia"), "barrido al viento");
destello(f(7).inicio, "destello: la caja");
zoom(f(8).inicio, "zoom: firma tranquila");
barrido(f(9).inicio, "barrido al camino");
destello(f(10).inicio, "destello: las manos de luz");
barrido(f(10).t("no"), "barrido: camina sin miedo");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -15, vel: 0.6, que: "la cámara entra" });
pon("papel", f(1).t("cambiar"), { db: -17, vel: 1.2, que: "la pluma sobre el papel" });
pon("late", f(1).t("habla"), { db: -16, que: "junta las manos" });
for (let i = 0; i < 6; i++) pon("tic", f(2).t("miedo") + i * 0.22, { db: -18, lp: 6000, vel: 1.1, que: "cae la arena" });
for (let i = 0; i < 4; i++) pon("papel", f(2).t("decisiones") + i * 0.14, { db: -18, vel: 1.6, que: "firma deprisa" });
pon("papel", f(2).t("apresuradas") + 0.05, { db: -12, vel: 0.9, que: "los papeles vuelan" });
for (let t = f(3).inicio + 0.2; t < f(3).t("y") - 0.1; t += 0.48) pon("tierra", t, { db: -21, vel: 1.2, que: "camina a la niebla" });
pon("aire", f(3).t("preguntamos"), { ancla: "empieza", db: -18, vel: 0.4, que: "la lluvia sobre ella" });
pon("late", f(3).t("mal"), { db: -16, que: "salieron mal" });
for (let i = 0; i < 6; i++) pon("tic", f(5).inicio + 0.1 + i * 0.3, { db: -18 - (i % 2), lp: 5000, vel: 1.2, que: "la aguja gira" });
pon("clic", f(5).t("direccion") + 0.2, { db: -13, que: "la aguja se para" });
pon("sube", f(6).t("sabiduria") - 0.2, { db: -14, que: "la luz sobre su cabeza" });
pon("aire", f(6).t("reconocer"), { ancla: "empieza", db: -18, vel: 0.45, que: "ora" });
pon("late", f(6).t("conviene"), { db: -16, que: "lo que te conviene" });
pon("sube", f(6).t("esperar") - 0.3, { db: -17, vel: 1.2, que: "el brote crece" });
pon("aire", f(6).t("valentia") + 0.3, { ancla: "empieza", db: -15, vel: 0.5, que: "el viento" });
pon("toque", f(6).t("aceptar"), { db: -15, vel: 0.9, que: "la mano en su hombro" });
pon("sube", f(7).t("bueno") - 0.2, { db: -16, vel: 1.1, que: "la caja brilla" });
pon("tierra", f(7).t("para") + 0.1, { db: -19, vel: 1.2, que: "se acerca" });
pon("aire", f(7).t("necesariamente"), { ancla: "empieza", db: -17, vel: 0.5, que: "alarga la mano" });
pon("estallido", f(7).t("paz") + 0.1, { db: -16, lp: 1500, que: "la caja se deshace" });
for (const w of ["fe", "sabiduria", "tranquilidad"]) pon("clic", f(8).t(w) - 0.03, { db: -16, vel: 1.05, que: `aparece ${w}` });
pon("sube", f(8).t("historia") - 0.1, { db: -13, que: "el papel brilla de oro" });
pon("late", f(9).t("ora"), { db: -16, que: "junta las manos" });
pon("aire", f(9).t("reflexiona"), { ancla: "empieza", db: -18, vel: 0.45, que: "cierra los ojos" });
pon("toque", f(9).t("confia") + 0.05, { db: -14, vel: 1.1, que: "pisa el escalón de luz" });
pon("sube", f(10).t("manos") - 0.2, { db: -14, que: "las manos de luz reciben el papel" });
for (let t = f(10).t("no") + 0.2; t < f(11).t("amen") - 0.2; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "camina tranquila" });
pon("estallido", f(10).t("miedo") + 0.1, { db: -16, lp: 1600, reves: true, que: "la sombra se deshace" });
pon("clic", f(11).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
