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
  whenReady,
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

// La escena 3D se carga aparte y cuando la página ya está lista,
// para no competir con la carga inicial. Si el CDN falla, el resto sigue igual.
const loadScene = () =>
  import("./scene.js")
    .then(({ initScene }) => initScene({ reduceMotion }))
    .catch(() => {});
whenReady(() => {
  if ("requestIdleCallback" in window) requestIdleCallback(loadScene, { timeout: 1200 });
  else setTimeout(loadScene, 200);
});
