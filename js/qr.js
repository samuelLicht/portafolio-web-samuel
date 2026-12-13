/* Código QR hacia GitHub, generado en el navegador con una librería gratuita */
const SRC = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";

export function initQR() {
  const box = document.querySelector("[data-qr]");
  if (!box) return;

  const draw = () => {
    if (typeof window.qrcode !== "function") return;
    const qr = window.qrcode(0, "M");
    qr.addData(box.dataset.qr);
    qr.make();
    const n = qr.getModuleCount();
    let path = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
      }
    }
    box.innerHTML = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="Código QR al perfil de GitHub"><path fill="#0b0606" d="${path}"/></svg>`;
    box.closest(".contact-qr")?.classList.add("has-qr");
  };

  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = draw;
    document.head.appendChild(s);
  }, { rootMargin: "400px" });
  io.observe(box.closest(".contact") || box);
}
