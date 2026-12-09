import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("cuidaron"), "el recuerdo del parque");
zoom(f(1).t("tambien"), "mamá anciana");
barrido(f(2).inicio, "el reloj");
barrido(f(2).t("con"), "el sofá");
destello(f(2).t("regalos"), "el regalo");
barrido(f(3).inicio, "la capilla");
zoom(f(3).t("desde"), "el corazón");
barrido(f(4).inicio, "el camino");
barrido(f(4).t("sin"), "el abrazo");
barrido(f(5).inicio, "la oficina");
barrido(f(5).t("abrazos") - 0.16, "la puerta");
barrido(f(5).t("y"), "las fotos");
destello(f(6).inicio, "la iglesia");
barrido(f(6).t("cuida"), "el hospital");
barrido(f(7).inicio, "la batería");
barrido(f(7).t("dame"), "caminan");
zoom(f(7).t("como"), "el recuerdo");
destello(f(8).inicio, "el bosque");
barrido(f(8).t("demostrarles") - 0.12, "las flores");
barrido(f(8).t("todavia"), "el reloj");
barrido(f(9).inicio, "el comedor");
barrido(f(9).t("abrazarlos") - 0.1, "el abrazo");
barrido(f(9).t("agradecerles") + 0.27, "gracias");
barrido(f(10).inicio, "la foto");
destello(f(10).t("momentos"), "la mesa");
barrido(f(11).inicio, "señala");
barrido(f(11).t("no"), "el calendario");
barrido(f(11).t("cuanto"), "el celular");
destello(f(12).inicio, "la montaña");
barrido(f(12).t("para"), "el parque");
zoom(f(12).t("los"), "el bebé");
zoom(f(13).inicio, "amén");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("sube", 0.02, { db: -17, vel: 0.8, que: "entra la cámara" });
pon("late", f(1).t("alguien"), { db: -16, que: "le toma las manos" });
for (let i = 0; i < 5; i++) pon("tic", f(2).inicio + 0.3 + i * 0.3, { db: -20, que: "corre el reloj" });
pon("golpe", f(2).t("tiempo"), { db: -19, lp: 2500, que: "golpe en tiempo" });
pon("sube", f(2).t("valiosos") - 0.2, { db: -14, que: "se abre el regalo" });
for (let i = 0; i < 3; i++) pon("late", f(3).t("profundo") + i * 0.39, { db: -16, que: "late el corazón" });
pon("aire", f(4).t("vayan"), { ancla: "empieza", db: -19, vel: 0.5, que: "se alejan" });
pon("late", f(4).t("amo"), { db: -15, que: "el abrazo" });
for (let i = 0; i < 4; i++) pon("aviso", f(5).t("ocupado") - 0.2 + i * 0.5, { db: -21, que: "suena el celular" });
pon("clic", f(5).t("llamarlos") + 0.4, { db: -17, que: "llamada perdida" });
for (let i = 0; i < 3; i++) pon("papel", f(5).t("y") + 0.15 + i * 0.3, { db: -18, que: "cae una foto" });
pon("sube", f(5).t("valorar") - 0.3, { db: -19, vel: 0.7, que: "pierden el color" });
pon("sube", f(6).t("bendice") - 0.3, { db: -15, que: "bajan los rayos" });
pon("sube", f(6).t("acompanalos") - 0.2, { db: -15, que: "la figura de luz" });
pon("hueco", f(7).t("faltar"), { db: -21, vel: 0.9, que: "la batería baja" });
for (let t = f(7).t("dame") + 0.1; t < f(7).t("como") - 0.2; t += 0.45) pon("tierra", t, { db: -25, vel: 1.2, que: "pasos" });
pon("late", f(8).t("amor"), { db: -15, que: "las flores" });
for (let i = 0; i < 4; i++) pon("tic", f(8).t("todavia") + 0.2 + i * 0.33, { db: -21, que: "el reloj" });
pon("late", f(9).t("abrazarlos"), { db: -15, que: "el abrazo" });
pon("clic", f(9).t("agradecerles") + 0.37, { db: -17, que: "GRACIAS" });
pon("toque", f(10).t("extranaremos") + 0.4, { db: -20, vel: 0.9, que: "la lágrima" });
pon("golpe", f(11).t("tu"), { db: -20, lp: 2500, que: "te señala" });
pon("papel", f(11).t("manana") + 0.15, { db: -16, que: "se arranca la hoja" });
pon("toque", f(11).t("cuanto") + 0.2, { db: -18, que: "llama" });
pon("late", f(11).t("amas"), { db: -15, que: "contesta mamá" });
pon("sube", f(12).t("anos") - 0.3, { db: -14, que: "sale el sol" });
for (let t = f(12).t("para") + 0.1; t < f(12).t("los") - 0.2; t += 0.45) pon("tierra", t, { db: -25, vel: 1.2, que: "pasos" });
pon("late", f(13).t("jesus"), { db: -16, que: "el abrazo" });
pon("clic", f(13).t("amen") + 0.03, { db: -16, que: "AMÉN" });

pon("madera", f(9).t("tiempo"), { db: -22, que: "taza en la mesa" });
pon("toque", f(9).t("escucharlos"), { db: -21, vel: 1.1, que: "papá cuenta" });

export default e;
