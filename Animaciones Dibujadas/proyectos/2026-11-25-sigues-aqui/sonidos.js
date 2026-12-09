import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
zoom(f(1).t("lloraste"), "zoom: llora");
destello(f(2).inicio, "destello: el espejo");
barrido(f(3).inicio, "barrido: el muro");
barrido(f(3).t("perdido") - 0.16, "barrido: la silla vacía");
destello(f(3).t("y"), "destello: la tormenta");
zoom(f(4).inicio, "zoom: preocupaciones");
barrido(f(4).t("no"), "barrido: la colina");
barrido(f(5).inicio, "barrido: los deseos");
destello(f(5).t("pero"), "destello: la puerta");
barrido(f(6).inicio, "barrido: la noche de lluvia");
barrido(f(6).t("y"), "barrido vertical: el camino");
zoom(f(7).inicio, "zoom: su cuarto");
barrido(f(7).t("deja"), "barrido: lo que falta");
destello(f(8).inicio, "destello: agradece");
zoom(f(9).inicio - 0.1, "zoom: amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.5, que: "la lluvia en la ventana" });
pon("late", f(1).t("noche"), { db: -16, que: "aquella noche" });
pon("late", f(1).t("soportar"), { db: -16, que: "se seca las lágrimas" });
pon("toque", f(2).t("sigues"), { db: -15, vel: 1.0, que: "el reflejo sonríe" });
pon("clic", f(2).t("aqui"), { db: -16, que: "SIGUES AQUÍ" });
pon("roca", f(3).t("imposibles"), { db: -20, lp: 2500, que: "el muro se agrieta" });
pon("sube", f(3).t("imposibles") + 0.1, { db: -17, que: "la luz de la grieta" });
pon("madera", f(3).t("personas") - 0.1, { db: -21, vel: 0.9, que: "la mano en la silla" });
pon("golpe-hondo", f(3).t("batallas"), { db: -20, lp: 1200, que: "el trueno" });
pon("aire", f(3).t("nadie"), { ancla: "empieza", db: -17, vel: 0.7, que: "el viento" });
for (let i = 0; i < 4; i++) pon("clic", f(4).inicio + 0.25 + i * 0.3, { db: -18 - (i % 2), vel: 1.1, que: "aparece una preocupación" });
for (let i = 0; i < 6; i++) pon("toque", f(4).t("no") + 0.15 + i * 0.25, { db: -20 - (i % 2), vel: 1.0 + i * 0.05, que: "se enciende una vuelta del camino" });
pon("sube", f(4).t("superado") - 0.2, { db: -15, que: "llega arriba" });
for (let i = 0; i < 4; i++) pon("toque", f(5).inicio + 0.2 + i * 0.35, { db: -21, vel: 1.3, que: "burbuja de deseo" });
pon("sube", f(5).t("valioso") - 0.2, { db: -16, que: "la luz de la puerta" });
pon("madera", f(5).t("oportunidad") - 0.2, { db: -18, vel: 1.0, que: "la puerta se abre" });
pon("sube", f(5).t("oportunidad"), { db: -14, que: "sale la luz" });
pon("aire", f(6).inicio + 0.1, { ancla: "empieza", db: -18, vel: 0.5, que: "la lluvia" });
pon("sube", f(6).t("contigo") - 0.2, { db: -14, que: "la mano de luz" });
for (let t = f(6).t("y") + 0.2; t < f(7).inicio - 0.1; t += 0.46) pon("tierra", t, { db: -21, vel: 1.2, que: "camina" });
pon("sube", f(6).t("confiar") - 0.4, { db: -16, que: "aparece la figura de luz" });
pon("clic", f(7).inicio + 0.4, { db: -19, que: "la lámpara" });
for (let i = 0; i < 4; i++) pon("toque", f(7).t("deja") + 0.2 + i * 0.3, { db: -21, vel: 1.3, que: "burbuja de lo que falta" });
pon("aire", f(7).t("falta"), { ancla: "empieza", db: -18, vel: 0.5, que: "se van las burbujas" });
for (let i = 0; i < 5; i++) pon("toque", f(8).t("agradece") + i * 0.35, { db: -18 - (i % 2), vel: 1.0 + i * 0.05, que: "se enciende un recuerdo" });
pon("sube", f(8).t("fuerzas") - 0.2, { db: -15, que: "alza las manos" });
pon("late", f(8).t("creias"), { db: -16, que: "creías no tener" });
pon("sube", f(8).t("ninguna") - 0.3, { db: -14, que: "la luz la envuelve" });
pon("clic", f(9).inicio + 0.05, { db: -16, que: "AMÉN" });

export default e;
