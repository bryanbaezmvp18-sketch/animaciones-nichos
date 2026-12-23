// Fachadas del barrio de cerca: cada ventana tiene listones inclinados que apuntan al suelo; abajo pasa la gente cabizbaja.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(3).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
