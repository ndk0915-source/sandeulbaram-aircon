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
    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let isPanning = false;
    let startX = 0;
    let startY = 0;
    let pinchStartDist = null;
    let pinchStartScale = 1;

    const MIN_SCALE = 1;
    const MAX_SCALE = 4;

    const applyTransform = () => {
      lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
      lightboxImg.classList.toggle("zoomed", scale > 1);
    };

    const resetZoom = () => {
      scale = 1;
      translateX = 0;
      translateY = 0;
      applyTransform();
    };

    const getDistance = (touches) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    document.querySelectorAll(".gallery-item img").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        resetZoom();
        lightbox.classList.add("open");
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      resetZoom();
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Mouse wheel zoom
    lightboxImg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.3 : 0.3;
      scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale + delta));
      if (scale === MIN_SCALE) { translateX = 0; translateY = 0; }
      applyTransform();
    }, { passive: false });

    // Double-click to toggle zoom
    lightboxImg.addEventListener("dblclick", () => {
      if (scale > MIN_SCALE) {
        resetZoom();
      } else {
        scale = 2.5;
        applyTransform();
      }
    });

    // Mouse drag to pan when zoomed in
    lightboxImg.addEventListener("mousedown", (e) => {
      if (scale <= MIN_SCALE) return;
      isPanning = true;
      startX = e.clientX - translateX;
      startY = e.clientY - translateY;
      lightboxImg.classList.add("panning");
    });
    document.addEventListener("mousemove", (e) => {
      if (!isPanning) return;
      translateX = e.clientX - startX;
      translateY = e.clientY - startY;
      applyTransform();
    });
    document.addEventListener("mouseup", () => {
      isPanning = false;
      lightboxImg.classList.remove("panning");
    });

    // Touch pinch-to-zoom and one-finger pan
    lightboxImg.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = getDistance(e.touches);
        pinchStartScale = scale;
      } else if (e.touches.length === 1 && scale > MIN_SCALE) {
        isPanning = true;
        startX = e.touches[0].clientX - translateX;
        startY = e.touches[0].clientY - translateY;
      }
    });
    lightboxImg.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist) {
        e.preventDefault();
        const dist = getDistance(e.touches);
        scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, pinchStartScale * (dist / pinchStartDist)));
        applyTransform();
      } else if (e.touches.length === 1 && isPanning) {
        e.preventDefault();
        translateX = e.touches[0].clientX - startX;
        translateY = e.touches[0].clientY - startY;
        applyTransform();
      }
    }, { passive: false });
    lightboxImg.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) pinchStartDist = null;
      if (e.touches.length === 0) isPanning = false;
    });
  }
});
