import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
zoom(f(1).t("comparar"), "zoom a la pantalla partida");
barrido(f(2).inicio, "barrido: sueños");
barrido(f(2).t("comprando"), "deslizar: casas");
barrido(f(2).t("formando"), "deslizar: familias");
barrido(f(2).t("y"), "deslizar: metas");
barrido(f(3).inicio, "barrido: ¿por qué yo no?");
destello(f(4).inicio, "destello: escucha");
barrido(f(5).inicio, "barrido: las etiquetas");
zoom(f(5).t("simplemente"), "zoom: el capullo");
barrido(f(6).inicio, "barrido: el jardín");
barrido(f(6).t("y"), "barrido: el botón");
destello(f(7).inicio, "destello: la biblioteca");
barrido(f(8).inicio, "barrido: el celular");
zoom(f(8).t("comienza"), "zoom: los logros");
barrido(f(9).inicio, "barrido: la ventana");
destello(f(9).t("podrias"), "destello: su sala");
barrido(f(10).inicio, "barrido: la mesa");
zoom(f(11).inicio, "zoom: el amanecer");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -17, vel: 0.5, que: "la cámara entra" });
for (let i = 0; i < 3; i++) pon("tic", 0.4 + i * 0.6, { db: -19, lp: 6000, vel: 1.2, que: "desliza el dedo" });
pon("late", f(1).t("felicidad"), { db: -15, que: "pierde la felicidad" });
pon("estallido", f(1).t("comparar") + 0.2, { db: -20, lp: 3000, que: "el confeti de los demás" });
pon("late", f(1).t("demas"), { db: -16, que: "ella, sola" });
for (const w of ["cumpliendo", "comprando", "formando", "alcanzando"]) for (let i = 0; i < 3; i++) pon("toque", f(2).t(w) + 0.15 + i * 0.18, { db: -21 - i, vel: 1.3, que: "suben los «me gusta»" });
pon("clic", f(2).t("casas"), { db: -18, que: "la llave" });
pon("aire", f(2).t("metas"), { ancla: "empieza", db: -18, vel: 0.5, que: "la bandera" });
pon("late", f(3).t("dios"), { db: -16, que: "«Dios…»" });
pon("late", f(3).t("todavia"), { db: -14, que: "¿todavía no?" });
pon("sube", f(4).t("escucha") - 0.3, { db: -14, que: "baja la luz" });
pon("papel", f(5).t("atrasado") - 0.2, { db: -15, vel: 1.0, que: "le pegan ATRASADA" });
pon("papel", f(5).t("fracasando") - 0.5, { db: -14, vel: 0.9, que: "la tacha" });
pon("papel", f(5).t("fracasando") - 0.2, { db: -15, vel: 1.0, que: "le pegan FRACASANDO" });
pon("papel", f(5).t("fracasando") + 0.4, { db: -14, vel: 0.9, que: "la tacha" });
pon("aire", f(5).t("fracasando") + 0.8, { ancla: "empieza", db: -18, vel: 0.5, que: "caen las etiquetas" });
pon("cruje", f(5).t("proceso") - 0.4, { db: -20, que: "el capullo se abre" });
pon("sube", f(5).t("proceso"), { db: -14, que: "sale la mariposa" });
for (let i = 0; i < 6; i++) pon("toque", f(6).inicio + 0.3 + [0, 0.18, 0.42, 0.08, 0.3][i % 5] * 3 + i * 0.05, { db: -20 - (i % 2), vel: 1.1 + i * 0.05, que: "se abre una flor" });
pon("sube", f(6).t("valgan") - 0.3, { db: -15, que: "el botón brilla" });
pon("sube", f(7).t("historia") - 0.3, { db: -14, que: "el libro se ilumina" });
pon("clic", f(8).t("demas"), { db: -15, que: "apaga el celular" });
pon("aire", f(8).t("demas") + 0.1, { ancla: "empieza", db: -19, vel: 0.45, que: "respira" });
for (let i = 0; i < 6; i++) pon("toque", f(8).t("valorar") - 0.3 + i * 0.25, { db: -18 - (i % 2), vel: 1.0 + i * 0.06, que: "aparece un logro" });
pon("aire", f(9).inicio + 0.2, { ancla: "empieza", db: -19, vel: 0.45, que: "la noche en la ventana" });
pon("tierra", f(9).t("tuyas") - 0.6, { db: -18, vel: 1.2, que: "la hija corre" });
pon("late", f(9).t("tuyas"), { db: -15, que: "la abraza" });
for (let i = 0; i < 6; i++) pon("papel", f(10).t("trabajando") - 0.1 + i * 0.14, { db: -21, vel: 1.6, que: "escribe" });
pon("sube", f(10).t("paciencia") - 0.2, { db: -15, que: "florece la planta" });
pon("estallido", f(11).t("celebrado") - 0.1, { db: -16, lp: 3500, que: "el confeti" });
pon("clic", f(12).inicio + 0.03, { db: -16, que: "AMÉN" });

export default e;
