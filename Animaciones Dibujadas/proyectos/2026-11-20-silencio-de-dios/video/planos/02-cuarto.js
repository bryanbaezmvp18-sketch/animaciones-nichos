// «Has llorado, has pedido una señal, has esperado un milagro… pero todo sigue igual. Y entonces te preguntas: «Dios,
// ¿acaso te olvidaste de mí?». Pero escucha esto… El silencio de Dios no significa su ausencia.»
// Corte en «Has»: el cuarto, ella arrodillada en la ventana. Una sola cámara:
// - «llorado»: a su cara; una lágrima cae a las manos.
// - «señal»: levanta la vista; la cámara va a la ventana: cielo vacío.
// - «milagro»: la cámara se aleja hasta ver el reloj y la vela: el reloj corre horas y la vela se consume.
// - «igual»: todo se para.
// - «te preguntas… Dios»: mira arriba; «mí»: la vela se apaga, un hilo de humo; a oscuras.
// - «Pero escucha esto»: a oscuras, solo el humo.
// - «Dios»: una luz cálida nace sobre ella; «ausencia»: la cámara se aleja y es una mano enorme de luz que la cubre.
import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";

const { suave: su, tramo: tr, mez: mz } = k;
const f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5);
export const desde = (vv) => vv.frase(2).inicio;
const Tllor = f2.t("llorado"), Tsen = f2.t("senal"), Tmil = f2.t("milagro"), Tpero = f2.t("pero"), Tigual = f2.t("igual");
const Tpreg = f3.t("preguntas"), Tdios3 = f3.t("dios"), Tolv = f3.t("olvidaste"), Tmi = f3.t("mi");
const Tesc = f4.t("escucha"), Tsil = f5.t("silencio"), Tdios = f5.t("dios"), Taus = f5.t("ausencia");
const Tfin = v.frase(6).inicio;
export const apaga = Tmi + 0.12;
export const momentos = { Tllor, Tsen, Tmil, Tigual, Tmi, Tdios, Taus, apaga };

const medir = k.lienzo(4, 4).getContext("2d");
const S0 = m.arrodillada(medir, m.RODILLA[0], m.RODILLA[1], 1, { inclina: 0.3 });
const alza = (t) => 0.35 * su(tr(t, Tsen - 0.2, Tsen + 0.3)) * (1 - su(tr(t, Tmil - 0.3, Tmil + 0.2))) + 0.9 * su(tr(t, Tpreg, Tdios3 + 0.2)) * (1 - 0.5 * su(tr(t, Tsil, Taus)));

const T0 = f2.inicio, TD0 = Tllor + 0.05, TD1 = Tllor + 0.65;
const camX = k.claves([[T0, 560], [Tllor - 0.05, 560], [Tllor + 0.45, 500], [Tsen - 0.15, 520], [Tsen + 0.35, 790], [Tmil - 0.25, 760], [Tmil + 0.35, 500], [Tigual + 0.4, 500], [Tpreg + 0.3, 520], [Tmi, 560], [Tesc + 0.6, 560], [Tdios, 540], [Taus + 0.2, 520], [Tfin, 520]]);
const camY = k.claves([[T0, 1260], [Tllor - 0.05, 1250], [Tllor + 0.45, 1130], [Tsen - 0.15, 1120], [Tsen + 0.35, 900], [Tmil - 0.25, 900], [Tmil + 0.35, 1050], [Tigual + 0.4, 1050], [Tpreg + 0.3, 1100], [Tmi, 1110], [Tesc + 0.6, 1110], [Tdios, 1030], [Taus + 0.2, 860], [Tfin, 850]]);
const camZ = k.claves([[T0, 1.15], [Tllor - 0.05, 1.2], [Tllor + 0.45, 2.3], [Tsen - 0.15, 2.2], [Tsen + 0.35, 1.7], [Tmil - 0.25, 1.75], [Tmil + 0.35, 0.95], [Tigual + 0.4, 0.97], [Tpreg + 0.3, 1.7], [Tmi, 1.75], [Tesc + 0.6, 1.85], [Tdios, 1.5], [Taus + 0.2, 0.72], [Tfin, 0.7]]);

export function dibuja(g, t) {
  const c = { x: camX(t), y: camY(t), z: camZ(t) };
  const pasa = su(tr(t, Tmil, Tigual - 0.15));             // el tiempo que pasa
  const largo = 1 - 0.72 * pasa;
  const llama = 1 - su(tr(t, Tmi - 0.05, apaga));
  const oscuro = 0.82 * su(tr(t, Tmi, apaga + 0.3));
  const luz = su(tr(t, Tdios - 0.25, Tdios + 0.7)), revela = su(tr(t, Tdios + 0.3, Taus + 0.25));

  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  m.cuarto(g, t, { reloj: pasa * 5 });
  const s = m.arrodillada(g, m.RODILLA[0], m.RODILLA[1], 1, { alza: alza(t), inclina: 0.3 });
  m.vela(g, t, m.VELA[0], m.VELA[1], 1, largo, 0);
  // la lágrima
  const u = tr(t, TD0, TD1);
  if (u > 0 && u < 1) {
    const x = mz(S0.ojo[0], S0.manos[0] - 30, u), y = mz(S0.ojo[1] + 16, S0.manos[1] - 40, u * u);
    g.fillStyle = "rgba(210,230,250,0.9)"; g.beginPath(); g.ellipse(x, y, 7, 10, 0, 0, Math.PI * 2); g.fill();
    k.brillo(g, x, y, 40, "200,225,255", 0.6);
  }
  // a oscuras cuando se apaga la vela
  if (oscuro > 0) { g.fillStyle = `rgba(4,3,3,${oscuro * (1 - 0.6 * luz)})`; g.fillRect(-1500, -1500, 4000, 5000); }
  // la llama, encima de la oscuridad
  const hv = (40 + 140 * largo), yv = m.VELA[1] - hv - 14;
  if (llama > 0.01) m.vela(g, t, m.VELA[0], m.VELA[1], 1, largo, llama);
  m.humo(g, t, apaga, m.VELA[0], yv, 1.2);
  // la luz que siempre estuvo: nace sobre ella y es una mano enorme
  if (luz > 0) {
    k.luzCalida(g, s.cabeza[0] + 60, s.cabeza[1] - 120, 700 + 900 * revela, 0.8 * luz);
    k.brillo(g, s.cabeza[0] + 60, s.cabeza[1] - 160, 260, "255,226,170", 0.6 * luz * (1 - revela));
    m.manoLuz(g, m.RODILLA[0] + 80, m.RODILLA[1] - 330, 3.4, -0.06, revela);
    g.save(); g.globalAlpha = su(luz);
    m.arrodillada(g, m.RODILLA[0], m.RODILLA[1], 1, { alza: alza(t), inclina: 0.3, luz: [0.2, -1] });
    g.restore();
    g.fillStyle = `rgba(4,3,3,${0.35 * luz * (1 - revela * 0.5)})`; g.beginPath(); g.arc(s.cabeza[0], s.cabeza[1] + 250, 330, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  if (luz > 0 && revela > 0.3) m_velo(g, revela);
  k.vineta(g, 0.66); k.grano(g, t, 0.07);
}
function m_velo(g, al) {
  const gr = g.createLinearGradient(0, 200, 0, 620);
  gr.addColorStop(0, "rgba(8,6,6,0)"); gr.addColorStop(0.3, `rgba(8,6,6,${0.55 * al})`); gr.addColorStop(0.7, `rgba(8,6,6,${0.55 * al})`); gr.addColorStop(1, "rgba(8,6,6,0)");
  g.fillStyle = gr; g.fillRect(0, 200, 1080, 420);
}
