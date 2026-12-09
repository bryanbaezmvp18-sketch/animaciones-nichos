import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("solo"), "la mesa");
barrido(f(1).t("sin"), "discuten");
barrido(f(1).t("lagrimas") - 0.24, "mamá llora");
destello(f(2).inicio, "la estrella");
barrido(f(2).t("que"), "las monedas");
destello(f(3).inicio, "el hogar");
barrido(f(4).inicio, "el corazón");
barrido(f(4).t("palabras") - 0.1, "las palabras");
barrido(f(4).t("esos"), "el orgullo");
destello(f(5).inicio, "sana");
barrido(f(6).inicio, "perdón");
barrido(f(6).t("escuchar") - 0.06, "escuchar");
barrido(f(6).t("valorar") - 0.06, "los padres");
barrido(f(7).inicio, "los lujos");
destello(f(7).t("sino"), "la cena");
barrido(f(8).inicio, "la salud");
barrido(f(8).t("el"), "unidos");
barrido(f(9).inicio, "la silla vacía");
destello(f(9).t("consuela"), "el recuerdo");
barrido(f(10).inicio, "los regalos");
destello(f(10).t("sino"), "el abrazo");
destello(f(11).inicio, "la estrella");
barrido(f(11).t("regalo"), "el regalo");
zoom(f(12).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.7, que: "la nieve" });
for (let i = 0; i < 4; i++) pon("toque", 0.25 + i * 0.25, { db: -20, vel: 1.2 + i * 0.05, que: "se encienden las luces" });
pon("sube", f(1).t("regalos"), { db: -20, vel: 0.6, que: "pierden el color" });
pon("sube", f(1).t("familia") - 0.5, { db: -16, que: "aparece la familia" });
pon("golpe", f(1).t("discusiones") + 0.2, { db: -20, lp: 2500, que: "discuten" });
pon("toque", f(1).t("lagrimas") + 0.2, { db: -21, vel: 0.9, que: "llora" });
pon("aire", f(1).t("rencores"), { ancla: "empieza", db: -19, vel: 0.8, que: "se dan la espalda" });
pon("sube", f(2).t("senor") + 0.4, { db: -16, que: "la estrella" });
for (let i = 0; i < 7; i++) pon("metal", f(2).t("dinero") - 0.3 + i * 0.12, { db: -24, vel: 1.5, que: "monedas" });
pon("aire", f(3).t("falte"), { ancla: "empieza", db: -19, vel: 0.7, que: "la paloma" });
pon("late", f(3).t("paz"), { db: -15, que: "el abrazo" });
pon("cruje", f(4).t("heridas"), { db: -19, que: "se agrieta el corazón" });
for (let i = 0; i < 3; i++) pon("golpe", f(4).t("palabras") + 0.1 + i * 0.35, { db: -22, lp: 2500, que: "una palabra" });
pon("aire", f(4).t("orgullo"), { ancla: "empieza", db: -18, vel: 0.8, que: "se dan la vuelta" });
pon("sube", f(5).t("sana") - 0.2, { db: -14, que: "se cierra la grieta" });
pon("toque", f(6).t("perdon"), { db: -18, que: "se dan la mano" });
pon("late", f(6).t("lado"), { db: -15, que: "el abrazo" });
for (let i = 0; i < 7; i++) pon("metal", f(7).inicio + i * 0.12, { db: -25, vel: 1.5, que: "oro" });
pon("sube", f(7).t("lujos"), { db: -20, vel: 0.6, que: "se apaga" });
pon("late", f(7).t("tranquilo"), { db: -16, que: "ríen" });
for (let i = 0; i < 4; i++) pon("tierra", f(8).inicio + 0.2 + i * 0.35, { db: -24, vel: 1.4, que: "baila la niña" });
pon("late", f(8).t("unidos"), { db: -15, que: "corazones" });
pon("clic", f(9).t("ya"), { db: -21, que: "la vela" });
pon("sube", f(9).t("recuerdos") - 0.3, { db: -16, que: "el recuerdo" });
for (let i = 0; i < 9; i++) pon("papel", f(10).inicio + i * 0.22, { db: -22, vel: 1.2, que: "cae un regalo" });
pon("late", f(10).t("abrazarnos"), { db: -14, que: "se abrazan" });
pon("sube", f(11).t("navidad"), { db: -16, que: "brilla la estrella" });
pon("sube", f(11).t("paz") - 0.3, { db: -14, que: "se abre el regalo" });
pon("late", f(11).t("familia"), { db: -15, que: "la familia" });
pon("late", f(12).t("jesus"), { db: -16, que: "oran" });
pon("clic", f(12).t("amen") + 0.03, { db: -16, que: "AMÉN" });

pon("toque", f(5).t("separado"), { db: -20, vel: 1.1, que: "se miran" });
pon("clic", f(7).t("familia"), { db: -22, que: "chocan las copas" });

export default e;
