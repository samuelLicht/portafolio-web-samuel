/* Escena 3D del hero con three.js (CDN gratuito): partículas, halo y poliedros */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

export function initScene({ reduceMotion = false } = {}) {
  const canvas = document.querySelector(".hero-canvas");
  const hero = document.querySelector("[data-hero]");
  const photo = document.querySelector(".hero-photo");
  if (!canvas || !hero) return;

  // En pantallas de alta densidad el suavizado casi no se nota y cuesta mucho a la GPU
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: dpr < 1.5, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    return; // sin WebGL: la página sigue funcionando sin la escena
  }
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0606, 9, 26);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const CREAM = 0xefe3cf;
  const RED = 0xe3394b;
  const WINE = 0x7d1422;

  /* Partículas */
  const count = window.innerWidth < 700 ? 420 : 900;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const cCream = new THREE.Color(CREAM);
  const cRed = new THREE.Color(RED);
  for (let i = 0; i < count; i++) {
    const r = 5 + Math.random() * 11;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(ph) * Math.cos(th);
    positions[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7;
    positions[i * 3 + 2] = r * Math.cos(ph) - 4;
    const c = Math.random() < 0.18 ? cRed : cCream;
    colors.set([c.r, c.g, c.b], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.7, depthWrite: false })
  );
  scene.add(particles);

  /* Halo alrededor de la foto: anillo + puntos orbitando */
  const halo = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.006, 8, 220),
    new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.85 })
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.003, 8, 220),
    new THREE.MeshBasicMaterial({ color: CREAM, transparent: true, opacity: 0.35 })
  );
  const orbitCount = 90;
  const orbitPos = new Float32Array(orbitCount * 3);
  for (let i = 0; i < orbitCount; i++) {
    const a = (i / orbitCount) * Math.PI * 2;
    const rr = 1.22 + (i % 3) * 0.035;
    orbitPos.set([Math.cos(a) * rr, Math.sin(a) * rr, 0], i * 3);
  }
  const orbitGeo = new THREE.BufferGeometry();
  orbitGeo.setAttribute("position", new THREE.BufferAttribute(orbitPos, 3));
  const orbit = new THREE.Points(
    orbitGeo,
    new THREE.PointsMaterial({ color: CREAM, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false })
  );
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), new THREE.MeshBasicMaterial({ color: RED }));
  halo.add(ring, ring2, orbit, moon);
  halo.rotation.set(1.18, 0.12, 0.25);
  scene.add(halo);

  /* Poliedros en alambre */
  const makeWire = (geo, color, opacity) =>
    new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    );

  const ico = new THREE.Group();
  ico.add(makeWire(new THREE.IcosahedronGeometry(1, 1), CREAM, 0.45));
  ico.add(makeWire(new THREE.IcosahedronGeometry(0.55, 0), RED, 0.9));
  scene.add(ico);

  const octa = new THREE.Group();
  octa.add(makeWire(new THREE.OctahedronGeometry(0.6, 0), RED, 0.75));
  octa.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), new THREE.MeshBasicMaterial({ color: WINE, transparent: true, opacity: 0.35 })));
  scene.add(octa);

  const knot = makeWire(new THREE.TorusKnotGeometry(0.42, 0.12, 64, 8), CREAM, 0.18);
  scene.add(knot);

  /* Colocación según el tamaño de la pantalla y la posición de la foto */
  let viewW = 1, viewH = 1, haloBase = 1;
  const layout = () => {
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    viewW = viewH * camera.aspect;

    const toWorld = (px, py) => [(px / w - 0.5) * viewW, -(py / h - 0.5) * viewH];

    if (photo) {
      const hr = hero.getBoundingClientRect();
      const pr = photo.getBoundingClientRect();
      const [x, y] = toWorld(pr.left - hr.left + pr.width / 2, pr.top - hr.top + pr.height * 0.46);
      halo.position.set(x, y, 0);
      haloBase = (pr.width / w) * viewW * 0.47;
      halo.scale.setScalar(haloBase);
    }

    const narrow = w < 700;
    ico.position.set(viewW * (narrow ? 0.36 : 0.45), viewH * (narrow ? 0.4 : 0.36), -1);
    ico.scale.setScalar(narrow ? 0.55 : 0.85);
    octa.position.set(-viewW * 0.45, viewH * 0.02, -0.5);
    octa.scale.setScalar(0.85);
    octa.visible = !narrow;
    knot.position.set(-viewW * 0.04, -viewH * 0.47, -2);
    knot.visible = !narrow;
  };

  /* Interacción */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  hero.addEventListener("pointermove", (e) => {
    mouse.tx = e.clientX / window.innerWidth - 0.5;
    mouse.ty = e.clientY / window.innerHeight - 0.5;
  });

  const clock = new THREE.Clock();
  const render = () => {
    const t = clock.getElapsedTime();
    const p = Number(hero.style.getPropertyValue("--p")) || 0;
    mouse.x += (mouse.tx - mouse.x) * 0.14;
    mouse.y += (mouse.ty - mouse.y) * 0.14;

    particles.rotation.y = t * 0.02 + mouse.x * 0.25;
    particles.rotation.x = mouse.y * 0.15 + p * 0.4;

    halo.rotation.z = 0.25 + t * 0.15;
    halo.rotation.x = 1.18 + mouse.y * 0.25 - p * 0.5;
    halo.rotation.y = 0.12 + mouse.x * 0.3;
    orbit.rotation.z = -t * 0.35;
    moon.position.set(Math.cos(t * 0.8 + Math.PI) * 1, Math.sin(t * 0.8 + Math.PI) * 1, 0);
    halo.scale.setScalar(haloBase * (1 + p * 0.25));

    ico.rotation.x = t * 0.25 + p * 2;
    ico.rotation.y = t * 0.32 + mouse.x * 0.8;
    octa.rotation.y = -t * 0.4 + p * 2.5;
    octa.rotation.z = t * 0.2;
        knot.rotation.x = t * 0.2;
    knot.rotation.y = t * 0.3;

    camera.position.x = mouse.x * 0.6;
    camera.position.y = -mouse.y * 0.4 - p * 2.2;
    camera.lookAt(0, -p * 1.4, 0);

    renderer.render(scene, camera);
  };

  layout();
  render();
  canvas.classList.add("is-on");

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { layout(); if (reduceMotion) render(); }, 120);
  });
  // La foto termina de animarse después del loader: recolocar
  setTimeout(layout, 2600);
  window.addEventListener("load", layout);

  if (reduceMotion) return;

  let visible = true;
  let raf = 0;
  const loop = () => {
    raf = 0;
    if (!visible || document.hidden) return;
    render();
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
  // Solo dibuja mientras se ve una parte apreciable del hero
  new IntersectionObserver((entries) => {
    visible = entries[0].intersectionRatio > 0.12;
    if (visible) start();
  }, { threshold: [0, 0.12, 0.3] }).observe(hero);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
  start();
}
