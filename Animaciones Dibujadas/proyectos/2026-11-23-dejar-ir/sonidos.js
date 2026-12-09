import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("en"), "barrido al pasillo");
barrido(f(2).t("imaginabas"), "barrido al camino");
zoom(f(3).inicio, "zoom a los recuerdos");
barrido(f(3).t("las"), "barrido a los anillos");
destello(f(5).t("sino"), "destello: el corazón");
barrido(f(6).inicio, "barrido al camino");
barrido(f(7).t("algun"), "barrido a la ventana");
destello(f(9).inicio, "destello: sana el corazón");
zoom(f(10).inicio, "zoom al lago");
barrido(f(4).inicio, "barrido a la foto");
barrido(f(5).inicio, "barrido al camino de noche");

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara entra" });
pon("cristal", f(1).t("lloraste") + 0.6, { db: -14, vel: 1.4, que: "la lágrima en el cristal de la foto" });
for (let t = f(1).t("en"); t < f(1).t("vida"); t += 0.46) pon("tierra", t, { db: -20, vel: 1.2, que: "pasos que se van" });
pon("madera", f(1).t("vida") + 0.5, { db: -12, vel: 0.9, que: "la puerta se cierra" });
pon("aire", f(2).t("duele") - 0.2, { ancla: "empieza", db: -17, vel: 0.6, que: "la mano al pecho" });
pon("late", f(2).t("perder"), { db: -15, que: "el corazón" });
for (let t = f(2).t("imaginabas"); t < f(2).t("siempre"); t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "caminan juntos" });
pon("estallido", f(2).t("siempre") + 0.25, { db: -15, lp: 2500, reves: true, que: "él se deshace en luz" });
for (let i = 0; i < 4; i++) pon("papel", f(3).inicio + 0.15 + i * 0.25, { db: -18 - i, vel: 1.0 + i * 0.1, que: "aparecen las fotos" });
pon("clic", f(3).t("momentos"), { db: -15, que: "golpe de zoom" });
pon("metal", f(3).t("promesas"), { db: -15, vel: 1.6, que: "los anillos" });
pon("sube", f(3).t("todo") - 0.3, { db: -15, que: "se dibuja la casa" });
pon("estallido", f(3).t("juntos") + 0.2, { db: -16, lp: 2500, reves: true, que: "la casa se deshace" });
pon("aire", f(4).inicio + 0.1, { ancla: "empieza", db: -19, vel: 0.4, que: "la foto boca abajo" });
for (let t = f(5).inicio + 0.3; t < f(5).t("aleje"); t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "él se aleja" });
pon("sube", f(5).t("dios"), { db: -13, que: "baja la luz sobre ella" });
pon("aire", f(5).t("castigarte"), { ancla: "empieza", db: -17, vel: 0.5, que: "la luz la envuelve" });
pon("sube", f(5).t("sanar") - 0.2, { db: -14, que: "el oro en las grietas" });
for (let t = f(6).inicio + 0.2; t < f(7).inicio - 0.2; t += 0.46) pon("tierra", t, { db: -20, vel: 1.2, que: "caminan" });
pon("aire", f(6).t("quedarse") - 0.25, { ancla: "empieza", db: -14, vel: 0.6, que: "se da la vuelta y se va" });
pon("aire", f(7).inicio + 0.1, { ancla: "empieza", db: -15, vel: 0.5, que: "la cámara pasa al lado vacío" });
pon("late", f(7).t("duela"), { db: -15, que: "la ausencia" });
pon("sube", f(7).t("comprender"), { db: -15, que: "amanece" });
pon("clic", f(7).t("paz") - 0.02, { db: -15, que: "PAZ" });
pon("cruje", f(8).t("aferres"), { db: -15, vel: 1.2, que: "aprieta el hilo" });
pon("desliza", f(8).t("marcharse") + 0.1, { db: -12, vel: 0.9, que: "el hilo se escurre" });
pon("late", f(9).t("sane"), { db: -12, que: "golpe de zoom: sane" });
pon("sube", f(9).t("dios"), { db: -14, que: "el oro" });
pon("aire", f(10).t("perder"), { ancla: "empieza", db: -18, vel: 0.4, que: "el lago" });
pon("sube", f(10).t("encontrarte") - 0.2, { db: -12, que: "su reflejo se ilumina" });
pon("late", f(10).t("mismo"), { db: -14, que: "la mano al pecho" });
pon("clic", f(11).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
