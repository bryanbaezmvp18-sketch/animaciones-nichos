// El alcalde se hunde con su muralla y cae de rodillas, derrotado.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(15).t("alcalde") - 0.2;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
