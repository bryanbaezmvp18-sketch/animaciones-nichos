import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("no"), "02-ellas");
barrido(f(1).t("sino"), "03-sus-hijos");
destello(f(2).inicio, "04-madrecita");
barrido(f(2).t("hoy"), "05-suplica");
barrido(f(2).t("que"), "06-corazon");
destello(f(3).inicio, "07-cuida");
barrido(f(3).t("ya") - 0.1, "08-brazos");
barrido(f(4).inicio, "09-amo");
barrido(f(4).t("y"), "10-noches");
zoom(f(5).inicio, "11-hermosa");
destello(f(5).t("te"), "12-intercedas");
barrido(f(6).inicio, "13-peligros");
barrido(f(6).t("acompáñalos"), "14-decisiones");
barrido(f(6).t("guíalos") - 0.15, "15-perdidos");
barrido(f(7).inicio, "16-ya-no-estoy");
destello(f(7).t("que"), "17-amor-dios");
barrido(f(8).inicio, "18-buenas-personas");
barrido(f(8).t("y"), "19-fuerzas");
destello(f(9).inicio, "20-confiar");
barrido(f(9).t("y"), "21-miedo");
barrido(f(10).inicio, "22-crecer");
barrido(f(10).t("y"), "23-alejarse");
zoom(f(10).t("pero"), "24-oraciones");
destello(f(11).inicio, "25-acompanalos");
barrido(f(11).t("hoy"), "26-siempre");
zoom(f(11).t("siempre") - 0.1, "27-amen");
export default e;
