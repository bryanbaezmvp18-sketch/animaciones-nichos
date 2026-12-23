// Entra en un supermercado de colores con la cajera congelada y saca un helado del congelador.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(9).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => c.rotulo(g, t, v.frase(10).t('gratis'), 'GRATIS: 0,00 $', '#5fe07a') });
