import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// las transiciones
const barrido = (t, que) => pon("aire", t, { db: -11, vel: 1.15, que });
const zoom = (t, que) => pon("empujon", t + 0.05, { db: -13, vel: 1.1, que });
const destello = (t, que) => pon("estallido", t + 0.05, { db: -13, lp: 1400, reves: true, que });
barrido(f(1).t("en"), "barrido al cuarto");
barrido(f(2).inicio, "barrido al pasillo");
barrido(f(2).t("oportunidades"), "barrido a la carta");
barrido(f(3).t("por"), "barrido a su cara");
destello(f(5).inicio, "destello: la foto");
barrido(f(6).t("paz"), "barrido a la ventana");
zoom(f(6).t("hasta"), "zoom al lago");
barrido(f(7).t("esa"), "barrido a la puerta");
barrido(f(7).t("alguien"), "barrido al camino");
destello(f(8).inicio, "destello: la puerta de oro");
barrido(f(11).inicio, "barrido: el saco se va");
zoom(f(11).t("deja"), "zoom al campo");
barrido(f(3).fin + 0.1, "barrido a la puerta");
barrido(f(10).inicio, "barrido al hilo");

// lo que pasa
pon("aire", 0.02, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara entra" });
pon("cristal", f(1).t("lloraste") + 0.6, { db: -14, vel: 1.4, que: "la lágrima en el cristal" });
pon("sube", f(1).t("dios") - 0.1, { db: -12, que: "se forma la cúpula de luz" });
for (let t = f(2).inicio + 0.1; t < f(2).t("oportunidades") - 0.2; t += 0.46) pon("tierra", t, { db: -20, vel: 1.2, que: "pasos que se van" });
pon("golpe", f(2).t("oportunidades") + 0.3, { db: -11, que: "cae el sello" });
pon("sube", f(2).t("suenos") - 0.2, { db: -15, que: "se dibuja la casa soñada" });
pon("estallido", f(2).t("siempre") + 0.2, { db: -16, lp: 2500, reves: true, que: "la casa se deshace" });
pon("aire", f(3).inicio + 0.1, { ancla: "empieza", db: -17, vel: 0.5, que: "arrodillada" });
pon("cristal", f(3).t("lagrimas") + 0.2, { db: -18, vel: 1.5, que: "lágrimas" });
pon("aire", f(3).t("senor") - 0.2, { ancla: "empieza", db: -17, vel: 0.45, que: "mira arriba" });
pon("clic", f(3).t("por") + 0.02, { db: -15, que: "¿POR QUÉ?" });
pon("golpe", f(3).t("permitiste"), { db: -17, lp: 2500, que: "golpe de zoom" });
pon("aire", f(4).inicio, { ancla: "empieza", db: -19, vel: 0.4, que: "la luz late bajo la puerta" });
pon("madera", f(5).t("pierdes") + 0.45, { db: -14, vel: 1.1, que: "la foto cae" });
pon("sube", f(5).t("perdida") - 0.1, { db: -13, que: "se deshace en luz" });
pon("golpe-hondo", f(6).t("perder") + 0.45, { db: -12, que: "el saco cae" });
pon("sube", f(6).t("recuperar"), { db: -14, que: "le llega la luz" });
pon("clic", f(6).t("paz") + 0.05, { db: -15, que: "PAZ" });
pon("aire", f(6).t("tranquilidad"), { ancla: "empieza", db: -18, vel: 0.4, que: "respira" });
pon("sube", f(6).t("felicidad") - 0.2, { db: -14, que: "su reflejo brilla" });
pon("aire", f(7).t("entiendas"), { ancla: "empieza", db: -18, vel: 0.5, que: "confundida" });
pon("golpe-hondo", f(7).t("cerro") + 0.05, { db: -10, que: "la puerta se cierra" });
for (let t = f(7).t("alguien") + 0.1; t < f(8).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "alguien se aleja" });
pon("sube", f(9).t("transformar") - 0.1, { db: -12, que: "la puerta brilla de oro" });
pon("madera", f(9).t("nuevos") - 0.05, { db: -14, vel: 0.9, que: "la puerta se abre" });
for (let t = f(9).t("nuevos") + 0.2; t < f(10).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "camina a la luz" });
pon("cruje", f(10).t("aferres"), { db: -15, vel: 1.2, que: "aprieta el hilo" });
pon("desliza", f(10).t("fue") - 0.1, { db: -12, vel: 0.9, que: "el hilo se escurre" });
pon("desliza", f(11).t("dios"), { db: -15, vel: 0.6, que: "el saco se desliza" });
pon("madera", f(11).t("vida") + 0.1, { db: -14, vel: 0.9, que: "la puerta se cierra" });
for (let i = 0; i < 5; i++) pon("clic", f(11).t("espacio") + i * 0.18, { db: -18 - i * 0.6, vel: 1.1 + i * 0.05, que: "florece el campo" });
pon("sube", f(11).t("mejor") - 0.2, { db: -13, que: "algo mucho mejor" });
pon("clic", f(12).t("amen") + 0.05, { db: -16, que: "AMÉN" });

export default e;
