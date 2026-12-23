// La cámara sube sobre la plaza libre al amanecer: la gente celebra con confeti, sin murallas ni cajas, hasta ver todo el mundo.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(20).inicio - 0.04;
export const entrada = "barrido-v";
export const dibuja = plano3d(import.meta.url);
