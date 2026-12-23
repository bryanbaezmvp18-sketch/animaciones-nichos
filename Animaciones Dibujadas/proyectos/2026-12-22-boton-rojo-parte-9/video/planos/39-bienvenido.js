import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(20).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pregunta(g, t, v.frase(20).fin - 0.45, '¿SU PADRE ES EL MALO?', 'Comenta SÍ o NO'); c.continuara(g, t, v.frase(20).fin - 0.25); } });
