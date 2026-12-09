import { v } from "#voz";
import { cierres } from "./video/planos/08-puertas.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(2).inicio, "barrido a la carta");
barrido(f(2).t("alguien"), "barrido: alguien se va");
zoom(f(2).t("o"), "zoom: arrodillada");
barrido(f(5).inicio, "barrido al pasillo de puertas");
zoom(f(5).t("algunas"), "zoom a través de la puerta");
destello(f(6).inicio, "destello: la caja");
barrido(f(8).inicio, "barrido al camino");
destello(f(9).inicio, "destello: la carta");
zoom(f(10).inicio, "zoom: las dos puertas");
barrido(f(3).inicio, "barrido a su cara");
barrido(f(7).inicio, "barrido: sentada");
pon("aire", f(2).t("simplemente"), { ancla: "empieza", db: -18, vel: 0.5, que: "suben más palabras" });
pon("cristal", f(3).t("lagrimas") + 0.3, { db: -18, vel: 1.5, que: "una lágrima" });
pon("cristal", f(3).t("dios") + 0.4, { db: -19, vel: 1.6, que: "otra lágrima" });
pon("late", f(3).t("mi"), { db: -15, que: "«a mí»" });
pon("aire", f(6).t("alejandote"), { ancla: "empieza", db: -15, vel: 0.45, que: "se aparta" });
pon("sube", f(6).t("deseas") - 0.2, { db: -16, vel: 1.1, que: "la caja brilla" });

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -13, vel: 0.7, que: "corre por el pasillo" });
for (let t = 0.15; t < f(1).t("cerro") - 0.1; t += 0.24) pon("tierra", t, { db: -21, vel: 1.4, que: "pasos" });
pon("golpe-hondo", f(1).t("cerro") + 0.03, { db: -8, que: "la puerta se cierra de golpe" });
pon("madera", f(1).t("cerro") + 0.05, { db: -12, vel: 0.9, que: "la madera" });
for (let i = 0; i < 3; i++) pon("madera", f(1).t("cuando") + 0.13 + i * 0.52, { db: -15, vel: 1.3, que: "golpea la puerta" });
pon("golpe", f(2).t("oportunidad") + 0.28, { db: -10, que: "cae el sello" });
for (let t = f(2).t("alguien"); t < f(2).t("algo"); t += 0.45) pon("tierra", t, { db: -20, vel: 1.2, que: "pasos que se van" });
pon("sube", f(2).t("tanto"), { db: -15, que: "suben las palabras" });
pon("cristal", f(2).t("no") + 0.08, { db: -9, vel: 0.9, que: "las palabras se rompen" });
pon("aire", f(3).t("dios") - 0.2, { ancla: "empieza", db: -17, vel: 0.5, que: "mira arriba" });
pon("clic", f(3).t("por") - 0.03, { db: -15, que: "¿POR QUÉ?" });
pon("aire", f(4).inicio + 0.1, { ancla: "empieza", db: -19, vel: 0.4, que: "la luz late" });
cierres.forEach((t, i) => pon("madera", t, { db: -14 - (i % 3) * 2, vel: 1.1 + (i % 4) * 0.1, que: "se cierra una puerta" }));
for (let i = 0; i < 4; i++) pon("roca", f(5).t("algunas") + 0.4 + i * 0.35, { db: -16 - i, vel: 0.8, lp: 3000, que: "caen piedras al abismo" });
pon("sube", f(5).t("proteccion"), { db: -12, que: "la luz que protege" });
pon("aire", f(6).t("dios") + 0.1, { ancla: "empieza", db: -14, vel: 0.5, que: "la mano de luz la aparta" });
pon("estallido", f(6).t("no") + 0.4, { db: -14, lp: 1500, que: "la caja se deshace" });
pon("aire", f(7).t("entiendas"), { ancla: "empieza", db: -19, vel: 0.5, que: "confundida" });
for (let t = f(8).inicio + 0.3; t < f(8).t("atras"); t += 0.43) pon("tierra", t, { db: -20, vel: 1.2, que: "camina" });
pon("aire", f(8).t("atras") - 0.2, { ancla: "empieza", db: -13, vel: 0.6, que: "se gira y mira atrás" });
pon("late", f(8).t("agradecer"), { db: -13, que: "la mano al pecho" });
pon("golpe", f(9).t("rechazo"), { db: -15, lp: 2500, que: "golpe de zoom: rechazo" });
pon("sube", f(9).t("manana"), { db: -13, que: "el sello gira a oro" });
pon("clic", f(9).t("bendicion"), { db: -13, que: "BENDICIÓN" });
pon("madera", f(10).t("dios") - 0.3, { db: -15, vel: 0.8, que: "se abre la puerta de luz" });
for (let t = f(10).t("dios") + 0.1; t < f(11).t("amen") - 0.2; t += 0.45) pon("tierra", t, { db: -20, vel: 1.2, que: "camina a la luz" });
pon("clic", f(11).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
