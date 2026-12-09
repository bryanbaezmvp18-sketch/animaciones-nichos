import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
zoom(f(1).t("abrazar"), "zoom al abrazo");
barrido(f(2).inicio, "barrido a la mesa");
destello(f(3).inicio, "destello: las manos y la vela");
barrido(f(4).inicio, "barrido vertical al atardecer");
zoom(f(5).inicio, "zoom a los tres cuadros");
barrido(f(5).t("cuida"), "barrido abajo: los pasos");
destello(f(5).t("alejalos"), "destello: la tormenta");
barrido(f(6).inicio, "barrido a la ventana");
barrido(f(6).t("fuerzas"), "barrido a la cuesta");
zoom(f(7).inicio, "zoom por la puerta del cuarto");
barrido(f(8).inicio, "barrido a la foto");
destello(f(8).t("senor"), "destello: el camino al sol");
barrido(f(10).inicio, "barrido al celular");
zoom(f(10).t("especial"), "zoom al abrazo dorado");

// ---------------------------------------------------------------- lo que pasa en cada escena
pon("aire", 0.02, { ancla: "empieza", db: -16, vel: 0.6, que: "la cámara entra por el pasillo" });
pon("madera", 0.3, { db: -22, vel: 0.9, que: "el piso del pasillo cruje" });
pon("late", f(1).t("ultimo"), { db: -15, que: "el último día" });
pon("late", f(1).t("familia"), { db: -16, que: "se abrazan fuerte" });
pon("tic", f(2).t("valioso") - 0.1, { db: -19, lp: 6000, vel: 1.1, que: "los cubiertos" });
pon("tic", f(2).t("valioso") + 0.25, { db: -21, lp: 6000, vel: 1.2, que: "los cubiertos" });
pon("sube", f(2).t("lado") - 0.3, { db: -18, vel: 1.1, que: "la luz se calienta" });
pon("aire", f(3).t("hoy"), { ancla: "empieza", db: -19, vel: 0.45, que: "junta las manos" });
pon("late", f(3).t("oracion"), { db: -16, que: "las manos juntas" });
pon("sube", f(4).t("familia") - 0.2, { db: -15, que: "la luz los envuelve" });
for (let i = 0; i < 4; i++) pon("toque", f(4).t("personas") + i * 0.22, { db: -21 - i, vel: 1.1 + i * 0.05, que: "suben corazones" });
pon("clic", f(5).inicio + 0.3, { db: -17, que: "el primer cuadro" });
pon("sube", f(5).inicio + 0.3, { db: -18, vel: 1.1, que: "cúpula sobre el hijo" });
pon("sube", f(5).t("dondequiera"), { db: -18, vel: 1.0, que: "cúpula sobre papá" });
pon("sube", f(5).t("esten"), { db: -18, vel: 0.95, que: "cúpula sobre el auto" });
for (let t = f(5).t("cuida") + 0.15; t < f(5).t("alejalos") - 0.1; t += 0.33) pon("tierra", t, { db: -19, vel: 1.2, que: "los pasos" });
pon("golpe-hondo", f(5).t("alejalos") + 0.3, { db: -20, lp: 1200, que: "el trueno" });
pon("aire", f(5).t("de"), { ancla: "empieza", db: -17, vel: 0.5, que: "la lluvia" });
pon("sube", f(5).t("peligro") - 0.1, { db: -14, que: "la cúpula los cubre" });
pon("sube", f(6).t("salud") - 0.2, { db: -16, que: "entra el sol" });
pon("toque", f(6).t("paz"), { db: -16, vel: 1.0, que: "se abren las flores" });
pon("tierra", f(6).t("superar") - 0.1, { db: -18, vel: 1.0, que: "lo levanta" });
pon("late", f(6).t("superar") + 0.4, { db: -16, que: "de pie" });
pon("late", f(7).t("amor"), { db: -15, que: "el corazón de luz" });
pon("sube", f(7).t("presencia") - 0.2, { db: -16, que: "la mano de luz" });
pon("toque", f(8).t("cerca") + 0.4, { db: -17, vel: 1.2, que: "la lágrima cae en el cristal" });
pon("sube", f(8).t("cuidarlos") - 0.1, { db: -16, que: "la foto brilla" });
for (let t = f(8).t("senor") + 0.3; t < f(9).inicio - 0.1; t += 0.5) pon("tierra", t, { db: -22, vel: 1.2, que: "caminan" });
pon("sube", f(8).t("acompanes") - 0.5, { db: -14, que: "aparece la figura de luz" });
pon("clic", f(9).inicio + 0.03, { db: -16, que: "AMÉN" });
pon("clic", f(10).t("comparte") + 0.1, { db: -14, que: "toca «Compartir»" });
pon("toque", f(10).t("comparte") + 0.45, { db: -16, vel: 1.1, que: "sale el mensaje" });
pon("late", f(10).t("especial") + 0.4, { db: -16, que: "el abrazo final" });

export default e;
