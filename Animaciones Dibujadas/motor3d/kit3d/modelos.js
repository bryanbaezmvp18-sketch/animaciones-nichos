// Modelos 3D de archivo (.glb / .gltf), por ejemplo los gratuitos de Kenney o Quaternius (licencia CC0), guardados en
// motor3d/modelos/ o en la carpeta del proyecto (video3d/modelos/). Se cargan antes de la escena:
//
//   export async function antes() { modelos.arbol = await k.cargarModelo("/motor3d/modelos/arbol.glb"); }
//   ... k.clonar(modelos.arbol)  (o modelos.arbol.clone())
//
// La ruta es la del servidor: empieza por /motor3d/... o por /proyectos/<proyecto>/video3d/...
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const cache = new Map();
export async function cargarModelo(ruta, { esc = 1, sombras = true } = {}) {
  if (!cache.has(ruta)) cache.set(ruta, new GLTFLoader().loadAsync(ruta).catch((e) => { cache.delete(ruta); throw new Error(`No se pudo cargar el modelo ${ruta}: ${e.message || e}`); }));
  const gltf = await cache.get(ruta);
  const o = gltf.scene.clone(true);
  o.scale.setScalar(esc);
  o.traverse((m) => { if (m.isMesh) { m.castShadow = sombras; m.receiveShadow = true; } });
  o.animaciones = gltf.animations;
  return o;
}
