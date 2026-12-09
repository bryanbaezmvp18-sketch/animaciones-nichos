import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(2).t("hoy"), "barrido al celular");
zoom(f(3).inicio, "zoom a la llanura");
barrido(f(3).fin + 0.15, "barrido a la plaza");
destello(f(5).t("para"), "destello: el corazón");
barrido(f(6).inicio, "barrido a la ciudad");
zoom(f(6).t("puedes"), "zoom a la colina");
barrido(f(8).inicio, "barrido a los caminos");
destello(f(8).t("sino"), "destello: el banco");
zoom(f(9).inicio, "zoom a la plaza");
zoom(f(2).inicio, "zoom a la promesa");
barrido(f(3).t("te"), "barrido arriba al cielo");
barrido(f(7).inicio, "barrido a la pantalla partida");

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -13, vel: 0.5, que: "la cámara gira sobre la plaza" });
pon("aire", 1.1, { ancla: "empieza", db: -16, vel: 0.45, que: "sigue girando y sube" });
pon("late", f(1).t("repente"), { db: -14, que: "de repente" });
for (let t = f(1).t("todos"); t < f(1).fin + 0.3; t += 0.17) pon("tierra", t, { db: -20, vel: 1.3, que: "se van en todas direcciones" });
pon("aire", f(1).t("alejarse"), { ancla: "empieza", db: -15, vel: 0.6, que: "se alejan" });
pon("toque", f(2).t("prometieron"), { db: -15, vel: 0.9, que: "los meñiques se enlazan" });
pon("desliza", f(2).t("contigo") + 0.3, { db: -15, vel: 1.1, que: "las manos se sueltan" });
pon("aviso", f(2).t("hoy") + 0.25, { db: -15, que: "su mensaje" });
pon("tic", f(2).t("preguntan") - 0.05, { db: -17, lp: 6000, que: "alguien escribe" });
pon("tic", f(2).t("preguntan") + 0.2, { db: -18, lp: 6000, que: "alguien escribe" });
pon("aire", f(3).t("soledad"), { ancla: "empieza", db: -17, vel: 0.4, que: "la llanura inmensa" });
pon("aire", f(3).t("dios") - 0.2, { ancla: "empieza", db: -16, vel: 0.45, que: "levanta la cabeza" });
pon("clic", f(3).t("solo") - 0.02, { db: -15, que: "SOLO" });
pon("desliza", f(3).t("solo") + 0.3, { db: -18, vel: 0.7, que: "las letras se separan" });
for (let i = 0; i < 5; i++) pon("tic", f(4).inicio + 0.1 + i * 0.4, { db: -19 - (i % 2) * 2, lp: 5000, vel: 1.2, que: "los ruidos giran" });
pon("aviso", f(5).t("veces"), { db: -18, que: "un aviso" });
pon("estallido", f(5).t("silencio"), { db: -15, lp: 1500, reves: true, que: "se apagan los ruidos" });
for (let i = 0; i < 4; i++) pon("late", f(5).t("escuchar") + i * 0.42, { db: -14 - i, que: "una onda de su voz" });
for (let i = 0; i < 6; i++) pon("clic", f(6).t("mundo") + i * 0.18, { db: -18 - (i % 3), vel: 0.8, que: "se apaga una ventana" });
for (let t = f(6).t("puedes") + 0.2; t < f(7).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -20, vel: 1.2, que: "sube la colina" });
pon("sube", f(6).t("el") - 0.3, { db: -12, que: "la luz crece" });
pon("sube", f(7).t("soledad") - 0.2, { db: -14, que: "la mano de luz" });
pon("cruje", f(7).t("abandono") + 0.1, { db: -14, vel: 1.4, que: "ABANDONO se tacha" });
for (let t = f(8).inicio + 0.3; t < f(8).t("sino") - 0.2; t += 0.3) pon("tierra", t, { db: -21, vel: 1.3, que: "se van por sus caminos" });
pon("sube", f(8).t("dios") - 0.2, { db: -13, que: "la figura de luz se sienta" });
pon("late", f(8).t("contigo"), { db: -14, que: "la mano al pecho" });
pon("aire", f(9).inicio + 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "la plaza" });
for (let t = f(10).t("alejen") - 0.5; t < f(10).t("dios"); t += 0.25) pon("tierra", t, { db: -21, vel: 1.3, que: "los últimos se van" });
pon("sube", f(10).t("dios") - 0.1, { db: -12, que: "se dibuja el corazón de luz" });
pon("late", f(10).t("amarte"), { db: -12, que: "el corazón" });
pon("clic", f(11).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
