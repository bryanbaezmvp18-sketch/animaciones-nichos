import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(10).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.movil(g, t, v.frase(9).t('vibró') - 0.1, [{ s: 'Hijo, sigo en el trabajo. NO le abras a nadie.', t0: v.frase(10).inicio, color: '#2f6fd6' }], ['Mamá', 'en línea']); } });
