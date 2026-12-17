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
});
