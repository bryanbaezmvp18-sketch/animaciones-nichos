import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("sentadas") - 0.3, "02-silla");
barrido(f(1).t("esperando"), "03-recupere");
destello(f(2).inicio, "04-senor");
barrido(f(2).t("por"), "05-familias");
barrido(f(3).inicio, "06-madre");
barrido(f(3).t("ese") - 0.2, "07-padre");
barrido(f(3).t("y"), "08-noticia");
destello(f(4).inicio, "09-miedo");
destello(f(5).inicio, "10-acompanes");
barrido(f(6).inicio, "11-fortaleza");
barrido(f(6).t("calma"), "12-dolores");
destello(f(7).inicio, "13-medicos");
barrido(f(7).t("y"), "14-cuidar");
destello(f(8).inicio, "15-abraza");
barrido(f(8).t("que"), "16-sin-dormir");
barrido(f(8).t("y"), "17-aliento");
barrido(f(9).inicio, "18-fe");
barrido(f(9).t("ni"), "19-apoyo");
barrido(f(10).inicio, "20-lagrimas");
barrido(f(10).t("ayúdanos"), "21-adelante");
destello(f(11).inicio, "22-noticias");
barrido(f(11).t("nuevas"), "23-sonreir");
zoom(f(12).inicio, "24-amen");
export default e;
