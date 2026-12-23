// kit3d: todo lo que una escena 3D puede usar. En un archivo de escena:
//   import * as k from "kit3d";
//   import { v } from "voz3d";
//   export default function () {
//     const E = k.escena({ cielo: "dia" });
//     k.pueblo(E, { gente: 12 });
//     const yo = k.personaje(E, k.ROPAS.protagonista);
//     return (t) => { yo.poner({ pos: [0, 0, 8], pose: k.poseAnda(t * 9) }); E.mira([0, 4, 20], [0, 3, 8]); };
//   }
import * as THREE from "three";
export { THREE };
export * from "./util.js";
export { escena, CIELOS, ANCHO, ALTO, escenaActual } from "./escena.js";
export * from "./camara.js";
export * from "./materiales.js";
export * from "./texturas.js";
export * from "./personaje.js";
export * from "./objetos.js";
export * from "./multitud.js";
export * from "./efectos.js";
export * from "./mundos.js";
export { cargarModelo } from "./modelos.js";
