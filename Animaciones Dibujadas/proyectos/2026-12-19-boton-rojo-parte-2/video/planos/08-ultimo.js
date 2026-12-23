import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(8).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pantalla(g, t, v.frase(8).inicio, [{ s: 'ÚLTIMO HUMANO REAL', t0: v.frase(8).inicio, color: '#ff5a5a', tam: 76 }, { s: 'DENTRO DE LA SIMULACIÓN', t0: v.frase(8).t('dentro'), color: '#ffffff', tam: 54 }], { borde: '#ff4040', alarma: 1 }); } });
