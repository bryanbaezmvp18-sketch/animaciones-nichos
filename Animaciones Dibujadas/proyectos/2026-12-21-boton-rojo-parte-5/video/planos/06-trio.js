import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(6).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const f = v.frase(6), C = f.t('otro') - 0.05, B = f.t('todavía') - 0.35; if (t < C) c.rotulo(g, t, f.t('astronauta'), 'YO, ASTRONAUTA', '#5fd0ff'); else if (t < B) c.rotulo(g, t, f.t('chef'), 'YO, CHEF', '#f2c94c'); else c.rotulo(g, t, B + 0.2, 'YO, BEBÉ', '#f28db2'); } });
