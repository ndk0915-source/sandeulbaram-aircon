document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".gallery-collapse").forEach((group) => {
    const cover = group.querySelector(".gallery-cover");
    const closeBtn = group.querySelector(".gallery-close");
    const buttons = group.querySelectorAll(".filter-btn");
    const items = group.querySelectorAll(".gallery-item");

    if (cover) {
      cover.addEventListener("click", () => {
        group.classList.add("open");
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        group.classList.remove("open");
        group.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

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
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && lightboxClose) {
    document.querySelectorAll(".gallery-item img").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
      });
    });

    const closeLightbox = () => lightbox.classList.remove("open");

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }
});
