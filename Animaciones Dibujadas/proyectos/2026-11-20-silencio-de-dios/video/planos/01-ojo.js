// «¿Alguna vez has orado con todas tus fuerzas… y has sentido que Dios no te responde?» Fotograma 0: pegados a su ojo, húmedo, con la llama de la vela reflejada; la cámara sale
// disparada hacia atrás hasta verla entera, arrodillada en la ventana con las manos juntas, y las palabras de la
// oración subiendo. Desde «y has sentido», igual que la otra: sube con las palabras al cielo, donde se deshacen.
import * as k from "#kit";
import { v } from "#voz";
import { hacer } from "../oracion.js";

const { suave: su, tramo: tr } = k;
export const desde = 0;
const f1 = v.frase(1);
const Tsent = f1.t("y"), Tresp = f1.t("responde"), Tfin = v.frase(2).inicio;
// el ojo: rodilla (380, 1640) → cabeza en torno a (447, 1074)
const OJO = [490, 1078];
const camX = k.claves([[0, OJO[0]], [0.9, 520], [1.9, 560], [Tsent - 0.1, 575], [Tresp, 560], [Tfin, 560]]);
const camY = k.claves([[0, OJO[1]], [0.9, 1120], [1.9, 1180], [Tsent - 0.1, 1130], [Tresp - 0.3, -2300], [Tfin, -2380]]);
const camZ = (t) => Math.exp(k.claves([[0, Math.log(14)], [0.9, Math.log(3.2)], [1.9, Math.log(1.5)], [Tsent - 0.1, Math.log(1.6)], [Tsent + 0.6, Math.log(1.2)], [Tresp - 0.3, Math.log(0.75)], [Tfin, Math.log(0.72)]])(t));
const cam = (t) => ({ x: camX(t), y: camY(t), z: camZ(t) });

export const dibuja = hacer(cam, (g, t, s) => {
  // el brillo húmedo del ojo con la llama reflejada, mientras se ve de cerca
  const cerca = 1 - su(tr(t, 0.3, 1.1));
  if (cerca <= 0) return;
  const [x, y] = [s.ojo[0] - 4, s.ojo[1]];
  g.save(); g.globalAlpha = cerca;
  g.fillStyle = "#f3ece4"; g.beginPath(); g.ellipse(x, y, 11, 8, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3a2214"; g.beginPath(); g.arc(x + 3, y, 6, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#0c0705"; g.beginPath(); g.arc(x + 3, y, 3.2, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,220,150,0.95)"; g.beginPath(); g.ellipse(x + 5, y - 2.2, 1.3, 2.2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(200,225,250,0.7)"; g.beginPath(); g.ellipse(x + 1, y + 8, 6, 2, 0, 0, Math.PI * 2); g.fill();
  g.restore();
});
