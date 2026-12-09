import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// ---------------------------------------------------------------- un sonido amable y suave en CADA transición (fundidos)
const fundido = (t, que) => pon("sube", t - 0.25, { db: -19, vel: 0.65, lp: 4500, que: `transición: ${que}` });
fundido(f(1).t("y"), "el teléfono");
fundido(f(2).inicio, "la casa llena");
fundido(f(2).t("hoy") - 0.3, "la silla vacía");
fundido(f(3).inicio, "ora");
fundido(f(4).inicio, "el álbum");
fundido(f(4).t("y"), "el abuelo");
fundido(f(5).inicio, "el porche");
fundido(f(6).inicio, "comen juntos");
fundido(f(6).t("ni"), "la escucha");
fundido(f(7).inicio, "el nieto");
fundido(f(8).t("visitarlos") - 0.4, "la puerta");
fundido(f(8).t("abrazarlos"), "el abrazo");
fundido(f(9).inicio, "las manos");
fundido(f(9).t("fueron"), "el bebé");
fundido(f(10).inicio, "el sofá");
fundido(f(11).inicio, "contesta");
fundido(f(11).t("quizas"), "juntos");

// ---------------------------------------------------------------- lo que pasa en cada escena
for (let t = 0.1; t < f(1).t("y"); t += 1.0) pon("tic", t, { db: -24, vel: 0.9, que: "el reloj de la sala" });
for (let t = f(1).t("y") + 0.3; t < f(2).inicio; t += 1.0) pon("tic", t, { db: -23, vel: 0.85, que: "el reloj, el teléfono no suena" });
pon("toque", f(2).t("risas"), { db: -22, vel: 1.2, que: "risas de la familia" });
pon("toque", f(2).t("abrazos"), { db: -23, vel: 1.1, que: "abrazos" });
pon("madera", f(2).t("comen") + 0.1, { db: -22, vel: 1.1, que: "la cuchara en el plato" });
pon("late", f(2).t("vacia"), { db: -19, lp: 2500, que: "la silla vacía" });
pon("toque", f(3).t("pedirte"), { db: -22, vel: 0.8, que: "las cuentas del rosario" });
pon("papel", f(4).t("fotografias"), { db: -19, que: "pasa la hoja del álbum" });
pon("clic", f(4).t("dice") , { db: -22, vel: 0.9, que: "el auricular" });
pon("late", f(4).t("extrana"), { db: -18, lp: 2500, que: "extraña a su familia" });
pon("aire", f(5).inicio + 0.2, { ancla: "empieza", db: -21, vel: 0.5, que: "el viento del atardecer" });
pon("madera", f(6).t("alimento"), { db: -22, vel: 1.1, que: "los platos" });
pon("toque", f(6).t("carino"), { db: -21, vel: 0.9, que: "le toma la mano" });
pon("pitido", f(7).t("recuerdanos"), { db: -26, vel: 1.1, que: "la pantalla del celular" });
pon("madera", f(8).t("visitarlos") - 0.15, { db: -18, que: "toca la puerta" });
pon("madera", f(8).t("visitarlos") + 0.15, { db: -19, que: "toca otra vez" });
pon("late", f(8).t("abrazarlos") + 0.1, { db: -16, que: "el abrazo" });
pon("late", f(9).t("sostuvieron"), { db: -17, lp: 2500, que: "esas manos" });
pon("toque", f(10).t("paz"), { db: -21, vel: 0.8, que: "la lámpara" });
for (let i = 0; i < 2; i++) pon("timbre", f(11).inicio + 0.15 + i * 0.75, { db: -20, vel: 1.0, que: "suena el teléfono" });
pon("clic", f(11).t("llamalo"), { db: -18, que: "contesta" });
pon("toque", f(11).t("alegria"), { db: -21, vel: 1.1, que: "risas" });
pon("clic", f(12).t("amen") + 0.03, { db: -16, que: "AMÉN" });

// ---------------------------------------------------------------- respiros con sonido suave
pon("aire", f(1).t("veces") - 0.6, { ancla: "empieza", db: -22, vel: 0.5, que: "el silencio de la casa" });
pon("toque", f(2).t("casa"), { db: -22, vel: 1.2, que: "niños en la mesa" });
pon("toque", f(2).t("hijos"), { db: -23, vel: 1.3, que: "risas de niños" });
pon("sube", f(3).t("abuelitos") - 0.3, { db: -22, vel: 0.6, lp: 4000, que: "crece la luz" });
pon("aire", f(5).t("dias"), { ancla: "empieza", db: -21, vel: 0.5, que: "el viento sigue" });
pon("toque", f(7).t("tambien"), { db: -24, vel: 1.2, que: "desliza en el celular" });
pon("toque", f(8).t("llamarlos"), { db: -23, vel: 1.1, que: "toca «Abuela»" });
pon("toque", f(11).t("dias"), { db: -22, vel: 1.2, que: "risas" });

export default e;
