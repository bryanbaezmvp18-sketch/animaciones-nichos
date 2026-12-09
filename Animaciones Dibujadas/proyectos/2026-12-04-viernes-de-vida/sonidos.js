import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("y"), "la oficina");
barrido(f(1).t("escucha"), "la sala");
destello(f(2).inicio, "la iglesia");
barrido(f(2).t("permitirme"), "la montaña");
barrido(f(3).inicio, "la semana");
barrido(f(4).inicio, "las nubes");
barrido(f(4).t("cansancio"), "la oficina");
barrido(f(4).t("en"), "la lluvia");
destello(f(5).inicio, "sale el sol");
destello(f(5).t("de"), "de pie");
barrido(f(6).inicio, "las quejas");
destello(f(6).t("ayudame"), "las bendiciones");
barrido(f(7).inicio, "la familia");
barrido(f(7).t("renueva"), "la batería");
destello(f(7).t("llena"), "el corazón");
barrido(f(8).inicio + 0.6, "el banco");
barrido(f(8).t("no"), "la lista");
destello(f(8).t("pero"), "la cena");
destello(f(9).inicio, "la playa");
zoom(f(10).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
for (let i = 0; i < 4; i++) pon("papel", 0.05 + i * 0.09, { db: -17, vel: 1.2, que: "vuelan las hojas" });
pon("golpe", f(1).t("viernes") + 0.1, { db: -15, que: "cae VIERNES" });
pon("timbre", f(1).t("viernes") + 0.2, { db: -20, que: "¡viernes!" });
pon("toque", f(1).t("llorar"), { db: -21, vel: 0.9, que: "un sollozo" });
pon("madera", f(1).t("oracion") - 0.3, { db: -21, que: "se sienta" });
pon("sube", f(2).t("gracias") - 0.2, { db: -15, que: "la luz" });
for (let t = f(2).t("permitirme") + 0.1; t < f(3).inicio - 0.5; t += 0.4) pon("tierra", t, { db: -25, vel: 1.2, que: "pasos" });
for (let i = 0; i < 4; i++) pon("papel", f(3).inicio + 0.1 + i * 0.3, { db: -19, que: "cae una hoja" });
for (let i = 0; i < 4; i++) pon("hueco", f(4).inicio + 0.2 + i * 0.28, { db: -23, vel: 0.9, que: "nubes" });
pon("pitido", f(4).t("cansancio") + 0.3, { db: -22, que: "batería baja" });
pon("tierra", f(4).t("en") + 0.2, { db: -18, que: "cae de rodillas" });
pon("sube", f(5).t("aqui") - 0.3, { db: -15, que: "sale el sol" });
pon("sube", f(5).t("pie") - 0.1, { db: -14, que: "se levanta" });
pon("late", f(5).t("fortaleza"), { db: -15, que: "abre los brazos" });
for (let i = 0; i < 4; i++) pon("clic", f(6).inicio + i * 0.12 + 0.05, { db: -22, que: "aparece una queja" });
for (let i = 0; i < 5; i++) pon("toque", f(6).t("ayudame") + 0.2 + i * 0.3, { db: -20, vel: 1.1 + i * 0.05, que: "una bendición" });
pon("late", f(7).t("familia"), { db: -15, que: "el abrazo" });
pon("sube", f(7).t("fuerzas") - 0.3, { db: -15, que: "se llena la batería" });
pon("late", f(7).t("corazon"), { db: -15, que: "el corazón" });
pon("aire", f(7).t("paz"), { ancla: "empieza", db: -19, vel: 0.7, que: "la paloma" });
pon("aire", f(8).t("quizas"), { ancla: "empieza", db: -21, vel: 0.5, que: "brisa del parque" });
for (let i = 0; i < 4; i++) pon("desliza", f(8).t("no") + 0.25 + i * 0.32, { db: -22, que: "tacha un sueño" });
pon("late", f(8).t("agradecer"), { db: -16, que: "ríen" });
pon("clic", f(9).t("viernes") - 0.03, { db: -16, que: "VIERNES" });
pon("timbre", f(9).t("viernes") + 0.1, { db: -21, que: "confeti" });
pon("late", f(10).t("jesus"), { db: -16, que: "oran" });
pon("clic", f(10).t("amen") + 0.03, { db: -16, que: "AMÉN" });

export default e;
