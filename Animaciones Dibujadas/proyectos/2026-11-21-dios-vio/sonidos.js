import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones: barridos con su aire, zooms con su empujón, destellos con una subida grave
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("que", 2), "barrido a la sala");
barrido(f(1).t("son"), "barrido: ríen");
barrido(f(2).t("tragaste"), "barrido a la lágrima");
zoom(f(2).t("fingiste"), "zoom a la máscara");
destello(f(4).inicio, "destello: Dios vio");
barrido(f(2).inicio, "barrido a su cara");
zoom(f(5).inicio, "zoom a sus lágrimas");
pon("golpe", f(4).t("vio"), { db: -15, lp: 2500, que: "golpe de zoom: vio" });
pon("aire", f(4).t("nunca") - 0.3, { ancla: "empieza", db: -15, vel: 0.6, que: "la mano al pecho" });
pon("late", f(4).t("nada"), { db: -14, que: "el corazón, callado" });
barrido(f(5).t("cada", 2), "barrido a la ventana");
destello(f(7).inicio, "destello: el corazón");
barrido(f(8).inicio, "barrido a la piedra");
barrido(f(8).t("deja"), "barrido al saco");
destello(f(8).t("permite"), "destello: sana");
zoom(f(9).inicio, "zoom: florece");

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -11, vel: 0.6, que: "la cámara entra en el cuarto" });
pon("golpe", f(1).t("triste"), { db: -16, lp: 2500, que: "golpe de zoom" });
for (let i = 0; i < 6; i++) pon("cristal", f(1).t("dano") - 0.3 + i * 0.09 + 0.25, { db: -16 - (i % 3), vel: 1.3 + (i % 3) * 0.15, que: "vuelan las palabras afiladas" });
pon("aire", f(1).t("saben"), { ancla: "empieza", db: -13, vel: 0.7, que: "cruza a la oscuridad" });
pon("golpe", f(1).t("sufriste"), { db: -15, lp: 2500, que: "golpe de zoom" });
pon("aire", f(2).t("callado") - 0.3, { ancla: "empieza", db: -18, vel: 0.6, que: "se tapa la boca" });
pon("cristal", f(2).t("lagrimas"), { db: -17, vel: 1.5, que: "la lágrima" });
pon("papel", f(2).t("todo"), { db: -16, vel: 1.1, que: "la máscara llega a la cara" });
pon("clic", f(2).t("bien"), { db: -15, que: "golpe de zoom" });
pon("madera", f(4).inicio - 0.3, { db: -14, vel: 1.1, que: "la máscara cae al suelo" });
for (let i = 0; i < 6; i++) pon("clic", f(4).t("trataron") - 0.3 + i * 0.08, { db: -18 - (i % 3), vel: 0.9 + i * 0.05, que: "aparecen las palabras" });
pon("sube", f(4).t("aunque") + 0.2, { db: -15, que: "las palabras se apagan en la luz" });
pon("sube", f(5).t("lagrima"), { db: -14, que: "suben las lágrimas" });
pon("sube", f(5).t("escondidas"), { db: -16, vel: 0.9, que: "más lágrimas" });
for (let i = 0; i < 3; i++) pon("aire", f(5).t("cada", 2) + 0.4 + i * 0.75, { ancla: "empieza", db: -18, vel: 0.5, que: "pasa una noche" });
pon("aire", f(6).t("nadie"), { ancla: "empieza", db: -14, vel: 0.5, que: "se desvanecen" });
pon("late", f(7).t("corazon"), { db: -12, que: "el corazón late" });
pon("late", f(7).t("verdad") + 0.1, { db: -13, que: "brilla" });
pon("roca", f(8).t("suelta") + 0.6, { db: -12, vel: 0.8, lp: 3000, que: "la piedra cae" });
pon("golpe-hondo", f(8).t("hicieron") + 0.45, { db: -12, que: "el saco cae" });
pon("sube", f(8).t("dios"), { db: -13, que: "el oro llena las grietas" });
pon("late", f(8).t("sane"), { db: -12, que: "golpe de zoom" });
pon("sube", f(9).t("rompieron"), { db: -14, que: "brotan flores" });
pon("aire", f(9).t("dios") - 0.1, { ancla: "empieza", db: -12, vel: 0.5, que: "la cámara se aleja al campo" });
for (let i = 0; i < 5; i++) pon("clic", f(9).t("florecer") - 0.6 + i * 0.16, { db: -18 - i * 0.5, vel: 1.1 + i * 0.05, que: "florece el campo" });
pon("clic", f(10).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
