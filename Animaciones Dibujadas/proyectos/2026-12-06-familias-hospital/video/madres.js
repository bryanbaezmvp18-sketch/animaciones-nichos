// Las piezas de «Madrecita de Guadalupe, por las madres que sufren por sus hijos»: la madre (morado), su hijo ya grande
// (azul), una amiga que la escucha y otras madres de Latinoamérica.
import * as k from "#kit";
export const MADRE = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#8a5a9c", chaqueta2: "#5e3c6a", claro: "#b384c5", pelo: "#2a1a12" } };
export const HIJO = { tipo: "hombre", pelo: "corto", ropa: { chaqueta: "#3a6aa8", chaqueta2: "#26487a", claro: "#6a9ad8", pelo: "#2a1a12" } };
export const HIJONINO = { tipo: "nino", ropa: { chaqueta: "#3a6aa8", chaqueta2: "#26487a", claro: "#6a9ad8" } };
export const ENFERMO = { tipo: "paciente" };
export const AMIGA = { tipo: "mujer", tono: "claro", pelo: "melena", ropa: { chaqueta: "#3a8a6a", chaqueta2: "#24603c", claro: "#5fb07f", pelo: "#6a3a1a" } };
export const MADRES = [
  { tipo: "campesina" },
  { tipo: "abuela-rebozo" },
  MADRE,
  { tipo: "mujer", tono: "oscuro", pelo: "rizos", ropa: { chaqueta: "#d9845a", chaqueta2: "#a85a3a", claro: "#f2a67a", pelo: "#1a1010" } },
  { tipo: "mujer", tono: "claro", pelo: "cola", ropa: { chaqueta: "#4a7ac8", chaqueta2: "#2a4a8a", claro: "#7aa4e0", pelo: "#3a2214" } },
];
// un marco de foto grande con lo que se le dibuje dentro
export function marcoFoto(g, x, y, w, h, dentro) {
  g.save(); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x - w / 2 + 14, y - h / 2 + 18, w, h);
  g.fillStyle = "#8a5a2a"; g.fillRect(x - w / 2, y - h / 2, w, h);
  g.fillStyle = "#f6e6c8"; g.fillRect(x - w / 2 + 28, y - h / 2 + 28, w - 56, h - 56);
  g.beginPath(); g.rect(x - w / 2 + 28, y - h / 2 + 28, w - 56, h - 56); g.clip(); dentro(); g.restore();
}
// la tarde que cae en el cuarto, sin oscurecerlo: luz cálida de lámpara
export function tardeCalida(g, al = 1) { k.brillo(g, 820, 900, 900, "255,200,130", 0.25 * al); }
// los hijos pequeños
export const NINA = { tipo: "nina", pelo: "coletas", ropa: { chaqueta: "#e86a8a", chaqueta2: "#b84a6a", claro: "#f29ab0", pelo: "#2a1a12" } };
export const NINO = { tipo: "nino", ropa: { chaqueta: "#3a6aa8", chaqueta2: "#26487a", claro: "#6a9ad8" } };
export const AMIGO = { tipo: "hombre", tono: "claro", pelo: "copete", ropa: { chaqueta: "#3a8a5a", chaqueta2: "#24603c", claro: "#5fb07f" } };
// un velo oscuro arriba para que se lea el subtítulo
export function veloArriba(g, al = 0.45) { const vg = g.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, `rgba(40,20,30,${al})`); vg.addColorStop(1, "rgba(40,20,30,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 700); }
// el hospital: el papá, el hijo enfermo (bata), la doctora y la enfermera
export const PADRE = { tipo: "hombre", pelo: "corto", bigote: true, ropa: { chaqueta: "#5a6a8a", chaqueta2: "#3a4660", claro: "#7a8aaa", pelo: "#2a1a12" } };
export const BATA = { tipo: "paciente", tono: "moreno" };
export const SILLA_RUEDAS = { postura: "sentada", silla: false, ruedas: true };
// un globo de diálogo con texto
export function globoTexto(g, texto, x, y, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.font = "700 46px Figtree"; const w = g.measureText(texto).width + 70;
  g.fillStyle = "rgba(0,0,0,0.18)"; k.redondo(g, x - w / 2 + 8, y - 50 + 10, w, 100, 40); g.fill();
  g.fillStyle = "#ffffff"; k.redondo(g, x - w / 2, y - 50, w, 100, 40); g.fill();
  g.beginPath(); g.moveTo(x - 30, y + 48); g.lineTo(x - 60, y + 100); g.lineTo(x + 10, y + 48); g.fill();
  g.fillStyle = "#3a2a1a"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, x, y + 2); g.restore();
}
