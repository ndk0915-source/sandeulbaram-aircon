document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      items.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  const galleryCollapse = document.getElementById("galleryCollapse");
  const galleryCover = document.getElementById("galleryCover");
  const galleryClose = document.getElementById("galleryClose");

  if (galleryCollapse && galleryCover && galleryClose) {
    galleryCover.addEventListener("click", () => {
      galleryCollapse.classList.add("open");
    });

    galleryClose.addEventListener("click", () => {
      galleryCollapse.classList.remove("open");
      galleryCollapse.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
});
