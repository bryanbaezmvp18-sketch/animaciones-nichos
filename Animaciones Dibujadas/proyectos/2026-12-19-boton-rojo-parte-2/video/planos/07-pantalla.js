import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(7).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pantalla(g, t, v.frase(7).inicio, [{ s: '> BUSCANDO JUGADOR...', t0: v.frase(7).inicio + 0.05, tam: 50 }, { s: 'JUGADOR: TÚ', t0: v.frase(7).t('nombre'), color: '#5fd0ff', tam: 84 }]); } });
