import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("regalos") - 0.1, "la fiesta");
barrido(f(1).t("hay"), "el banco");
barrido(f(2).inicio, "las cuentas");
barrido(f(2).t("familias"), "la videollamada");
barrido(f(2).t("corazones"), "la silla vacía");
destello(f(3).inicio, "la iglesia");
barrido(f(3).t("algo"), "todos");
destello(f(4).inicio, "el hogar");
barrido(f(4).t("aunque"), "el abrazo");
barrido(f(5).inicio, "el hospital");
barrido(f(5).t("para"), "la mesa");
barrido(f(6).inicio, "la parada");
barrido(f(6).t("lejos"), "el celular");
destello(f(7).inicio, "el niño");
barrido(f(7).t("y"), "la abuela");
barrido(f(8).inicio, "compartir");
destello(f(8).t("perdonar") - 0.06, "los hermanos");
barrido(f(9).inicio, "el árbol");
destello(f(9).t("sino"), "entregar");
barrido(f(10).inicio, "el abrazo");
barrido(f(10).t("corazones") - 0.26, "corazones");
barrido(f(10).t("y"), "la casa");
destello(f(11).inicio, "ella escucha");
destello(f(11).t("regalale"), "el amanecer");
zoom(f(12).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.7, que: "la nieve" });
for (let i = 0; i < 4; i++) pon("toque", 0.25 + i * 0.25, { db: -20, vel: 1.2 + i * 0.05, que: "se encienden las luces" });
pon("papel", f(1).t("preparan"), { db: -21, vel: 1.2, que: "envuelve" });
pon("sube", f(1).t("celebraciones"), { db: -17, vel: 1.1, que: "confeti" });
pon("late", f(1).t("silencio"), { db: -17, que: "solo" });
pon("papel", f(2).t("comprar"), { db: -21, vel: 1.1, que: "las cuentas" });
pon("toque", f(2).t("distancia"), { db: -21, vel: 1.2, que: "suena la llamada" });
pon("clic", f(2).t("extrañan"), { db: -22, que: "la vela" });
pon("sube", f(3).t("senor") + 0.3, { db: -17, que: "los rayos" });
pon("sube", f(3).t("especial"), { db: -15, que: "la estrella" });
pon("sube", f(4).t("sonreir") - 0.4, { db: -15, que: "abre el regalo" });
pon("late", f(4).t("vida"), { db: -16, que: "el abrazo" });
pon("sube", f(5).t("bendice") + 0.2, { db: -17, que: "la luz" });
pon("clic", f(5).t("alimento"), { db: -21, que: "los platos" });
pon("sube", f(6).t("quienes"), { db: -17, que: "la mano de luz" });
pon("late", f(6).t("aman"), { db: -16, que: "corazones" });
pon("sube", f(7).t("olvidado") - 0.5, { db: -15, que: "llega el regalo" });
pon("sube", f(7).t("pierda"), { db: -17, que: "sale el sol" });
pon("toque", f(8).t("compartir"), { db: -19, vel: 1.1, que: "le da el regalo" });
pon("late", f(8).t("valorar"), { db: -15, que: "se abrazan" });
for (let i = 0; i < 8; i++) pon("papel", f(9).inicio + i * 0.2, { db: -23, vel: 1.2, que: "cae un regalo" });
pon("sube", f(9).t("arbol"), { db: -20, vel: 0.6, que: "pierde el color" });
pon("late", f(9).t("amor"), { db: -14, que: "el corazón" });
pon("late", f(10).t("abrazos"), { db: -15, que: "el abrazo" });
pon("late", f(10).t("agradecidos"), { db: -17, que: "corazones" });
pon("aire", f(10).t("hogares"), { ancla: "empieza", db: -19, vel: 0.7, que: "la paloma" });
pon("toque", f(11).t("escucha"), { db: -21, que: "el celular" });
pon("sube", f(11).t("volver"), { db: -16, que: "abre los brazos" });
pon("late", f(12).t("jesus"), { db: -16, que: "oran" });
pon("clic", f(12).t("amen") + 0.03, { db: -16, que: "AMÉN" });


pon("toque", f(9).t("capaces"), { db: -20, vel: 1.1, que: "le dan la manta" });
pon("sube", f(10).t("diciembre"), { db: -19, vel: 0.8, que: "se acercan" });

export default e;
