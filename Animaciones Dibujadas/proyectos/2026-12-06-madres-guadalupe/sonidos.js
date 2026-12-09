import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const f = (n) => v.frase(n);

// un sonido amable en CADA transición (preferencias.md)
const barrido = (t, que) => pon("aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0, que: `transición: ${que}` });
const zoom = (t, que) => pon("sube", t - 0.05, { db: -14, vel: 0.85, que: `transición: ${que}` });
const destello = (t, que) => { pon("toque", t, { db: -13, vel: 0.85, que: `transición: ${que}` }); pon("sube", t + 0.05, { db: -19, vel: 0.7, que: "su brillo" }); };
barrido(f(1).t("porque"), "02-crecieron");
barrido(f(1).t("preocupaciones") - 0.15, "03-preocupaciones");
destello(f(2).inicio, "04-madrecita");
barrido(f(2).t("hoy"), "05-todas");
barrido(f(2).t("lloran") - 0.2, "06-lloran");
barrido(f(3).inicio, "07-enfermo");
barrido(f(3).t("las") - 0.15, "08-lejos");
barrido(f(3).t("quienes") - 0.2, "09-llamada");
zoom(f(4).inicio, "10-hermosa");
barrido(f(4).t("tú"), "11-corazon");
destello(f(5).inicio, "12-intercedas");
barrido(f(5).t("cada") - 0.3, "13-cada-una");
barrido(f(6).inicio, "14-fortaleza");
barrido(f(6).t("tranquilidad") - 0.4, "15-tranquilidad");
destello(f(7).inicio, "16-manto");
barrido(f(7).t("acompaña"), "17-caminos");
barrido(f(7).t("ayúdalos") - 0.2, "18-casa");
barrido(f(8).inicio, "19-alejado");
zoom(f(8).t("devuélveles"), "20-esperanza");
barrido(f(9).inicio, "21-abrace");
destello(f(10).inicio, "22-madrecita");
barrido(f(10).t("que"), "23-sola");
zoom(f(11).inicio, "24-lagrimas");
destello(f(11).t("sonrisa") - 0.4, "25-sonrisa");
zoom(f(12).inicio, "26-amen");
export default e;
