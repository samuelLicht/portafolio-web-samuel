import { runLoader } from "./loader.js";
import {
  reduceMotion,
  initSplits,
  initReveals,
  initCounters,
  initScrollEffects,
  initNav,
  initPointer,
  initStackFilters,
} from "./motion.js";
import { initQR } from "./qr.js";

initSplits();
initReveals();
initCounters();
initScrollEffects();
initNav();
initPointer();
initStackFilters();
initQR();
runLoader();

// La escena 3D se carga aparte: si el CDN falla, el resto del sitio sigue igual
import("./scene.js")
  .then(({ initScene }) => initScene({ reduceMotion }))
  .catch(() => {});
