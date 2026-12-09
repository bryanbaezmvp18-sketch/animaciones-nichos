import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("comenzaras") - 0.3, "la familia");
barrido(f(2).inicio, "preocupado");
barrido(f(2).t("que"), "la mesa");
destello(f(3).inicio, "la estrella");
barrido(f(3).t("por"), "las fotos");
barrido(f(4).inicio, "la familia");
barrido(f(4).t("por") + 1.28, "el amigo");
barrido(f(4).t("quienes") - 0.18, "la lluvia");
barrido(f(5).inicio, "se alejan");
destello(f(5).t("pero"), "se quedan");
destello(f(6).inicio, "la iglesia");
barrido(f(6).t("dado"), "el café");
barrido(f(6).t("y"), "el aliento");
barrido(f(7).inicio, "el hospital");
barrido(f(7).t("caminos"), "el parque");
barrido(f(8).inicio, "la oficina");
destello(f(8).t("dame"), "la visita");
barrido(f(9).inicio, "la silla vacía");
destello(f(9).t("para"), "el abrazo");
barrido(f(10).inicio, "los regalos");
barrido(f(10).t("no"), "el regalo grande");
barrido(f(11).inicio, "las personas");
destello(f(11).t("dios"), "el abrazo");
destello(f(12).inicio, "la cena");
zoom(f(13).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.7, que: "la nieve" });
for (let i = 0; i < 4; i++) pon("toque", 0.25 + i * 0.25, { db: -20, vel: 1.2 + i * 0.05, que: "se encienden las luces" });
for (let i = 0; i < 3; i++) pon("toque", f(1).t("regalos") - 0.4 + i * 0.2, { db: -19, vel: 1.3, que: "burbuja" });
pon("tierra", f(1).t("abrazar") - 0.6, { db: -22, vel: 1.4, que: "corre la niña" });
pon("late", f(1).t("abrazar") + 0.2, { db: -15, que: "el abrazo" });
pon("sube", f(2).t("preocupados"), { db: -20, vel: 0.6, que: "preocupaciones" });
pon("clic", f(2).t("lado"), { db: -21, que: "baja el celular" });
pon("sube", f(3).t("senor") + 0.4, { db: -16, que: "la estrella" });
for (let i = 0; i < 3; i++) pon("papel", f(3).t("por") + 0.1 + i * 0.4, { db: -21, que: "una foto" });
pon("late", f(4).t("familia"), { db: -16, que: "la familia" });
pon("late", f(4).t("sinceros"), { db: -17, que: "ríen" });
pon("aire", f(4).t("estuvieron"), { ancla: "empieza", db: -19, vel: 0.8, que: "el paraguas" });
pon("aire", f(5).t("alejaron") - 0.3, { ancla: "empieza", db: -19, vel: 0.7, que: "se van" });
pon("sube", f(5).t("quedarse") - 0.4, { db: -15, que: "llegan" });
pon("sube", f(6).t("bendice") - 0.2, { db: -15, que: "los rayos" });
pon("clic", f(6).t("tiempo"), { db: -21, que: "la taza" });
for (let i = 0; i < 3; i++) pon("toque", f(6).t("aliento") - 0.1 + i * 0.5, { db: -19, vel: 1.1 + i * 0.05, que: "una palabra" });
pon("toque", f(7).t("salud"), { db: -19, que: "buenas noticias" });
pon("sube", f(7).t("paz") - 0.5, { db: -15, que: "la luz" });
for (let i = 0; i < 3; i++) pon("clic", f(8).t("olvidado") + 0.2 + i * 0.4, { db: -22, vel: 1.2, que: "suena el celular" });
pon("late", f(8).t("hoy"), { db: -14, que: "el abrazo" });
pon("clic", f(9).t("nunca"), { db: -22, que: "la vela" });
pon("late", f(9).t("importante"), { db: -15, que: "corazones" });
for (let i = 0; i < 7; i++) pon("papel", f(10).inicio + i * 0.25, { db: -22, vel: 1.2, que: "cae un regalo" });
pon("sube", f(10).t("envueltos") - 0.3, { db: -14, que: "se abre el regalo" });
for (let i = 0; i < 5; i++) pon("toque", f(11).inicio + i * 0.2, { db: -21, vel: 1.2 + i * 0.04, que: "brillan" });
pon("late", f(11).t("abrazando"), { db: -15, que: "el abrazo" });
pon("late", f(12).t("conmigo"), { db: -16, que: "ríen" });
pon("late", f(13).t("jesus"), { db: -16, que: "oran" });
pon("clic", f(13).t("amen") + 0.03, { db: -16, que: "AMÉN" });


pon("sube", f(1).t("valorar"), { db: -18, vel: 0.8, que: "se da vuelta" });
pon("toque", f(2).t("tenemos"), { db: -21, vel: 1.1, que: "giran las cosas" });
pon("toque", f(2).t("agradecer"), { db: -20, vel: 1.0, que: "le hablan" });
pon("aire", f(4).t("momentos"), { ancla: "empieza", db: -20, vel: 0.7, que: "la lluvia" });
pon("toque", f(12).t("senor"), { db: -20, vel: 1.15, que: "las velas" });
pon("clic", f(12).t("todavia"), { db: -22, que: "chocan las copas" });

export default e;
