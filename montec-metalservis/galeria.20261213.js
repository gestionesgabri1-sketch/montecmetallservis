(() => {
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const box = document.querySelector("#lightbox");
  if (!items.length || !box || typeof box.showModal !== "function") return;

  const image = box.querySelector("[data-lightbox-image]");
  const title = box.querySelector("[data-lightbox-title]");
  const count = box.querySelector("[data-lightbox-count]");
  let current = 0;
  let touchX = null;

  if (items.length < 2) box.dataset.single = "";

  function show(index) {
    current = (index + items.length) % items.length;
    const source = items[current].querySelector("img");
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    title.textContent = items[current].dataset.title || "";
    count.textContent = `${current + 1} / ${items.length}`;
  }

  items.forEach((item, index) => item.addEventListener("click", () => {
    show(index);
    box.showModal();
    document.body.style.overflow = "hidden";
  }));

  box.querySelector("[data-lightbox-close]").addEventListener("click", () => box.close());
  box.querySelector("[data-lightbox-prev]").addEventListener("click", () => show(current - 1));
  box.querySelector("[data-lightbox-next]").addEventListener("click", () => show(current + 1));
  box.addEventListener("close", () => { document.body.style.overflow = ""; });
  box.addEventListener("click", (event) => { if (event.target === box) box.close(); });
  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
  box.addEventListener("touchstart", (event) => { touchX = event.changedTouches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (event) => {
    if (touchX === null) return;
    const delta = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(delta) > 50) show(delta > 0 ? current - 1 : current + 1);
  }, { passive: true });
})();
