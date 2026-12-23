// El cartel oficial del gobierno cae sobre la plaza: «PROHIBIDO PRESIONAR», el botón tachado y el sello.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(3).t('gobierno') - 0.1;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => c.cartelGobierno(g, t, v.frase(3).t('gobierno') - 0.1, v.frase(3).t('prohibía'), v.frase(3).t('presionarlo')) });
