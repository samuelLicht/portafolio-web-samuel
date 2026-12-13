/* Loader: el SL se ilumina, la barra se llena y la pantalla se desvanece. Una sola vez por sesión. */
export function runLoader() {
  const root = document.documentElement;
  const loader = document.getElementById("loader");
  const counter = loader?.querySelector("[data-loader-count]");

  if (!loader || !root.classList.contains("loading")) {
    root.classList.add("ready");
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const duration = 1200;
    const start = performance.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem("sl-loader", "1"); } catch (e) { /* sin almacenamiento */ }
      loader.classList.add("is-leaving");
      root.classList.remove("loading", "scroll-locked");
      root.classList.add("ready");
      setTimeout(() => {
        loader.classList.remove("is-leaving");
        loader.remove(); // ya no se vuelve a usar: las hojas dejan de animarse
        resolve();
      }, 850);
    };

    const tick = (now) => {
      if (done) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      if (counter) counter.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      loader.style.setProperty("--load", eased.toFixed(3));
      if (t < 1) requestAnimationFrame(tick);
      else setTimeout(finish, 100);
    };
    requestAnimationFrame(tick);

    // Saltar con clic o Esc
    loader.addEventListener("click", finish, { once: true });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); }, { once: true });
  });
}
