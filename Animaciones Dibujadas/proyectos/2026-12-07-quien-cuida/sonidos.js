import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const fundido = (t, que) => pon("sube", t - 0.25, { db: -18, vel: 0.7, lp: 5000, que: `transición: ${que}` });
const sube = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -16, vel: 1.15, que: `transición: ${que}` });
const baja = (t, que) => pon("desliza", t - 0.1, { db: -18, vel: 0.9, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -14, vel: 0.8, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -20, vel: 0.7, que: "su brillo" }); };
const zoom = (t, que) => pon("sube", t - 0.05, { db: -15, vel: 0.85, que: `transición: ${que}` });
fundido(f(1).t("pero"), "se derrumba");
sube(f(1).t("nadie"), "el celular");
fundido(f(2).inicio, "ayuda");
baja(f(2).t("escucha") - 0.08, "escucha");
sube(f(2).t("pero"), "nunca habla");
fundido(f(3).inicio, "cansancio");
baja(f(3).t("lagrimas"), "la sonrisa");
destello(f(4).inicio, "fuerzas");
fundido(f(4).t("llena"), "paz");
sube(f(4).t("y"), "la cuidan");
fundido(f(5).inicio, "suelta");
baja(f(5).t("todos"), "descansa");
destello(f(6).inicio, "merece");
fundido(f(7).inicio, "oración");
zoom(f(7).t("abraces"), "el abrazo");
fundido(f(8).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.6, que: "la lluvia" });
pon("aire", 1.4, { ancla: "empieza", db: -18, vel: 0.6, que: "la lluvia sigue" });
pon("toque", f(1).t("siempre"), { db: -21, vel: 1.1, que: "gotas en el paraguas" });
pon("cruje", f(1).t("mundo"), { db: -16, que: "se agrieta" });
pon("golpe-hondo", f(1).t("derrumba"), { db: -17, lp: 2500, que: "se derrumba" });
for (let i = 0; i < 3; i++) pon("roca", f(1).t("derrumba") + 0.3 + i * 0.15, { db: -23, lp: 3000, vel: 1.2, que: "caen pedazos" });
for (let i = 0; i < 6; i++) pon("pitido", f(1).t("nadie") + 0.1 + i * 0.22, { db: -25, vel: 1.1, que: "llega un mensaje" });
for (let t = f(2).inicio + 0.1; t < f(2).t("ayuda") - 0.4; t += 0.46) pon("tierra", t, { db: -23, vel: 1.2, que: "camina con las bolsas" });
pon("papel", f(2).t("ayuda") - 0.2, { db: -20, que: "las bolsas" });
for (let i = 0; i < 3; i++) pon("toque", f(2).t("escucha") + 0.2 + i * 0.35, { db: -23, vel: 0.9, que: "su amiga habla" });
pon("aire", f(2).t("nunca"), { ancla: "empieza", db: -19, vel: 0.5, que: "el globo se desvanece" });
for (let i = 0; i < 3; i++) pon("tic", f(3).inicio + 0.1 + i * 0.45, { db: -19, lp: 6000, que: "el reloj de madrugada" });
pon("toque", f(3).t("sonrisa") - 0.3, { db: -20, vel: 1.2, que: "la lágrima" });
pon("sube", f(4).t("renueva") - 0.2, { db: -15, que: "la espiral de luz" });
pon("late", f(4).t("paz"), { db: -16, que: "su corazón se enciende" });
pon("toque", f(4).t("rodeala"), { db: -19, que: "el té" });
pon("papel", f(4).t("personas") + 0.3, { db: -21, que: "la manta" });
pon("late", f(4).t("cuidarla"), { db: -16, que: "la abrazan" });
pon("golpe", f(5).t("fuerte") + 0.05, { db: -19, lp: 2500, que: "caen las cajas" });
pon("aire", f(5).t("fuerte") + 0.3, { ancla: "empieza", db: -19, vel: 0.5, que: "respira" });
for (let i = 0; i < 4; i++) pon("toque", f(6).inicio + 0.3 + i * 0.12, { db: -20, vel: 1.1 + i * 0.05, que: "corazones hacia ella" });
pon("late", f(6).t("amor"), { db: -15, que: "llegan a su pecho" });
for (let i = 0; i < 4; i++) pon("toque", f(6).t("entrega") + 0.1 + i * 0.1, { db: -22, vel: 1.2, que: "brilla más" });
pon("toque", f(7).inicio + 0.3, { db: -21, que: "la vela" });
pon("late", f(7).t("corazon"), { db: -15, que: "el abrazo de luz" });
pon("aire", f(8).inicio + 0.2, { ancla: "empieza", db: -19, vel: 0.5, que: "la lluvia suave" });
pon("clic", f(8).t("amen") + 0.03, { db: -16, que: "AMÉN" });

export default e;
