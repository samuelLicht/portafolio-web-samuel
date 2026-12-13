/* Animaciones de scroll, interacción y navegación */
const root = document.documentElement;
export const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* Ejecuta cb cuando el loader terminó */
export function whenReady(cb) {
  if (root.classList.contains("ready")) { cb(); return; }
  const mo = new MutationObserver(() => {
    if (root.classList.contains("ready")) { mo.disconnect(); cb(); }
  });
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
}

/* ---------- Partir textos en letras ---------- */
function splitChars(el, charClass) {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  let ci = 0;
  text.split(" ").forEach((word, wi, words) => {
    const w = document.createElement("span");
    w.className = "split-word";
    w.setAttribute("aria-hidden", "true");
    [...word].forEach((ch) => {
      const c = document.createElement("span");
      c.className = charClass;
      c.style.setProperty("--ci", ci++);
      c.textContent = ch;
      w.appendChild(c);
    });
    el.appendChild(w);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
}

export function initSplits() {
  document.querySelectorAll("[data-split]").forEach((el) => splitChars(el, "split-char"));

  // Título gigante del hero
  const word = document.querySelector("[data-hero-word]");
  if (word) {
    const text = word.textContent.trim();
    word.textContent = "";
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--ci", i);
      s.textContent = ch;
      word.appendChild(s);
    });
    if (finePointer && !reduceMotion) {
      word.parentElement.style.pointerEvents = "auto";
      word.querySelectorAll(".ch").forEach((c) => {
        c.addEventListener("pointerenter", () => {
          c.classList.add("is-hot");
          c.animate(
            [{ transform: "none" }, { transform: "translateY(-6%) scaleY(1.08)" }, { transform: "none" }],
            { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" }
          );
          setTimeout(() => c.classList.remove("is-hot"), 700);
        });
      });
    }
  }

  // Palabras que se iluminan al hacer scroll
  document.querySelectorAll("[data-scrub-words]").forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement("span");
        s.className = "scrub-word";
        s.textContent = part;
        frag.appendChild(s);
      });
      node.replaceWith(frag);
    });
  });
}

/* ---------- Aparecer al entrar en pantalla ---------- */
export function initReveals() {
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty("--i", i));
  });

  const targets = document.querySelectorAll("[data-reveal], [data-stagger], [data-split]");
  const show = (el) => {
    el.classList.add("is-in");
    setTimeout(() => el.classList.add("is-settled"), 1700);
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(show);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );

  // El hero espera a que termine el loader
  const startHero = () => document.querySelectorAll(".hero [data-reveal]").forEach((el) => io.observe(el));
  targets.forEach((el) => { if (!el.closest(".hero")) io.observe(el); });
  whenReady(startHero);
}

/* ---------- Contadores ---------- */
export function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const run = (el) => {
    const end = Number(el.dataset.count);
    const pad = (n) => String(n).padStart(2, "0");
    if (reduceMotion) { el.textContent = pad(end); return; }
    const start = performance.now();
    const dur = 1400;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = pad(Math.round(end * (1 - Math.pow(1 - t, 4))));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      setTimeout(() => run(e.target), 400);
      io.unobserve(e.target);
    });
  }, { threshold: 0.6 });
  els.forEach((el) => { el.textContent = "00"; });
  whenReady(() => els.forEach((el) => io.observe(el)));
}

/* ---------- Scroll: progreso, parallax, palabras, proceso, cubo ---------- */
export function initScrollEffects() {
  const nav = document.querySelector(".nav");
  const progress = document.querySelector(".scroll-progress");
  const hero = document.querySelector("[data-hero]");
  const speedEls = [...document.querySelectorAll("[data-speed]")];
  const scrubEls = [...document.querySelectorAll("[data-scrub-words]")];
  const process = document.querySelector("[data-process]");
  const steps = process ? [...process.querySelectorAll(".step")] : [];
  const cube = document.querySelector("[data-cube]");
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    progress?.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);

    nav.classList.toggle("is-scrolled", y > 24);
    const goingDown = y > lastY;
    const menuOpen = root.classList.contains("menu-open");
    nav.classList.toggle("is-hidden", goingDown && y > vh * 0.9 && !menuOpen);
    lastY = y;

    if (hero) {
      const p = clamp(y / (hero.offsetHeight || vh), 0, 1);
      hero.style.setProperty("--p", reduceMotion ? 0 : p.toFixed(4));
    }

    if (!reduceMotion) {
      speedEls.forEach((el) => {
        if (y > vh * 1.4) return;
        el.style.transform = `translate3d(0, ${(y * Number(el.dataset.speed)).toFixed(1)}px, 0)`;
      });
    }

    scrubEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const words = el.querySelectorAll(".scrub-word");
      const t = reduceMotion ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      const lit = Math.round(t * words.length);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    });

    if (process) {
      const r = process.getBoundingClientRect();
      const t = clamp((vh * 0.6 - r.top) / r.height, 0, 1);
      process.style.setProperty("--fill", reduceMotion ? 1 : t.toFixed(4));
      steps.forEach((s, i) => s.classList.toggle("is-active", t > (i + 0.35) / steps.length));
    }

    if (cube && !reduceMotion) {
      const r = cube.getBoundingClientRect();
      cube.style.setProperty("--spin", `${((vh - r.top) * 0.35).toFixed(1)}deg`);
    }

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------- Navegación: sección activa, indicador y menú móvil ---------- */
export function initNav() {
  const links = [...document.querySelectorAll(".nav-links a")];
  const indicator = document.querySelector(".nav-indicator");
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const toggle = document.querySelector(".nav-toggle");
  const panel = document.getElementById("menu");
  links.forEach((a, i) => a.style.setProperty("--i", i));

  const moveIndicator = (a) => {
    if (!indicator) return;
    if (!a) { indicator.style.setProperty("--o", 0); return; }
    indicator.style.setProperty("--x", `${a.offsetLeft}px`);
    indicator.style.setProperty("--w", `${a.offsetWidth}px`);
    indicator.style.setProperty("--o", 1);
  };

  const setActive = (id) => {
    let current = null;
    links.forEach((a) => {
      const on = a.getAttribute("href") === `#${id}`;
      if (on) { a.setAttribute("aria-current", "true"); current = a; }
      else a.removeAttribute("aria-current");
    });
    moveIndicator(current);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
  const heroEl = document.getElementById("inicio");
  if (heroEl) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive("inicio"); });
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(heroEl);
  }

  // Al seleccionar una sección: ola en el titular y destello del panel
  const highlight = (target) => {
    if (!target || reduceMotion) return;
    const heading = target.querySelector("[data-split]");
    const panelEl = target.querySelector(".panel");
    setTimeout(() => {
      heading?.classList.remove("is-wave");
      panelEl?.classList.remove("is-targeted");
      void target.offsetWidth;
      heading?.classList.add("is-in", "is-wave");
      panelEl?.classList.add("is-targeted");
      setTimeout(() => { heading?.classList.remove("is-wave"); panelEl?.classList.remove("is-targeted"); }, 1600);
    }, 650);
  };

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", () => {
      const id = a.getAttribute("href");
      if (id.length > 1) highlight(document.querySelector(id));
    });
  });

  // Menú móvil
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    panel.classList.toggle("is-open", open);
    root.classList.toggle("scroll-locked", open);
    root.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1081px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  window.addEventListener("resize", () => moveIndicator(links.find((a) => a.hasAttribute("aria-current"))));
}

/* ---------- Puntero: cursor, inclinación, imán y luz ---------- */
export function initPointer() {
  if (!finePointer || reduceMotion) return;

  // Cursor: el punto sigue al mouse sin retraso y el anillo lo alcanza rápido
  const cursor = document.querySelector(".cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  root.classList.add("has-cursor");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, last = performance.now();
  window.addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.opacity = "1";
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
  }, { passive: true });
  const loop = (now) => {
    const k = 1 - Math.pow(1 - 0.45, (now - last) / 16.7);
    last = now;
    rx += (mx - rx) * k;
    ry += (my - ry) * k;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  document.addEventListener("pointerover", (e) => {
    cursor.classList.toggle("is-hover", !!e.target.closest("a, button, [data-tilt]"));
  });
  window.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
  window.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
  document.addEventListener("pointerleave", () => cursor.style.opacity = "0");

  // Inclinación 3D: medidas guardadas al entrar y un solo cálculo por cuadro
  const tiltResets = [];
  window.addEventListener("scroll", () => tiltResets.forEach((fn) => fn()), { passive: true });
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = el.matches(".tools li") ? 14 : 8;
    let rect = null, px = 0, py = 0, queued = false;
    tiltResets.push(() => { rect = null; });
    const apply = () => {
      queued = false;
      el.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
    };
    el.addEventListener("pointerenter", () => { rect = el.getBoundingClientRect(); el.classList.add("is-tilting"); });
    el.addEventListener("pointermove", (e) => {
      if (!rect) rect = el.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
      if (!queued) { queued = true; requestAnimationFrame(apply); }
    });
    el.addEventListener("pointerleave", () => {
      rect = null;
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });

  // Luz que sigue al puntero
  document.querySelectorAll("[data-spot]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Botones magnéticos
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener("pointerleave", () => { el.style.translate = "0 0"; });
  });

  // Foto del hero: leve movimiento con el puntero
  const photo = document.querySelector(".hero-photo img");
  const hero = document.querySelector("[data-hero]");
  if (photo && hero) {
    hero.addEventListener("pointermove", (e) => {
      const px = e.clientX / innerWidth - 0.5;
      const py = e.clientY / innerHeight - 0.5;
      photo.style.setProperty("--mx-p", `${(px * -14).toFixed(1)}px`);
      photo.style.setProperty("--my-p", `${(py * -10).toFixed(1)}px`);
    });
  }

  // Cubo: sigue al puntero
  const cube = document.querySelector("[data-cube]");
  const scene = cube?.closest(".soon-panel");
  if (cube && scene) {
    scene.addEventListener("pointermove", (e) => {
      const r = scene.getBoundingClientRect();
      cube.style.setProperty("--cx", `${(((e.clientX - r.left) / r.width - 0.5) * 50).toFixed(1)}deg`);
      cube.style.setProperty("--cy", `${(((e.clientY - r.top) / r.height - 0.5) * -40).toFixed(1)}deg`);
    });
  }
}

/* ---------- Filtros del stack ---------- */
export function initStackFilters() {
  const wrap = document.querySelector("[data-stack]");
  if (!wrap) return;
  const buttons = [...wrap.querySelectorAll("[data-filter]")];
  const items = [...wrap.querySelectorAll("[data-cat]")];
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      items.forEach((it, i) => {
        const on = f === "all" || it.dataset.cat === f;
        it.classList.toggle("is-dim", !on);
        if (on && !reduceMotion) {
          it.animate(
            [{ transform: "translateY(14px) scale(.96)" }, { transform: "none" }],
            { duration: 500, delay: i * 25, easing: "cubic-bezier(.16,1,.3,1)" }
          );
        }
      });
    });
  });
}
