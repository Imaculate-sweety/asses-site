// STICKY HEADER (appears after first fold)
const stickyHeader = document.getElementById("stickyHeader");
const heroSection = document.querySelector(".hero");

let lastScrollY = window.scrollY;

function updateStickyHeader() {
  const heroBottom = heroSection ? heroSection.offsetHeight : 400;
  const currentY = window.scrollY;

  if (currentY > heroBottom && currentY > lastScrollY + 5) {
    stickyHeader && stickyHeader.classList.add("visible");
  } else if (currentY < lastScrollY - 5 || currentY <= heroBottom) {
    stickyHeader && stickyHeader.classList.remove("visible");
  }

  lastScrollY = currentY;
}

window.addEventListener("scroll", updateStickyHeader);

// HERO IMAGE SLIDER + ZOOM PREVIEW
const slideImages = document.querySelectorAll(".hero-slide img");
const slideWrappers = document.querySelectorAll(".hero-slide");
const thumbs = document.querySelectorAll(".thumb");
const prevBtn = document.querySelector(".hero-slider .prev");
const nextBtn = document.querySelector(".hero-slider .next");
const zoomPanel = document.getElementById("heroZoom");
const zoomImg = document.getElementById("heroZoomImage");

let currentSlide = 0;

function applySlideVisibility() {
  slideWrappers.forEach((wrap, i) => wrap.classList.toggle("active", i === currentSlide));
  thumbs.forEach((t) =>
    t.classList.toggle("active", Number(t.dataset.index) === currentSlide)
  );
}

function setSlide(index) {
  currentSlide = (index + slideWrappers.length) % slideWrappers.length;
  applySlideVisibility();

  if (zoomImg && slideImages[currentSlide]) {
    zoomImg.src = slideImages[currentSlide].src;
    zoomPanel.classList.add("has-image");
    zoomImg.classList.add("visible");
  }
}

if (slideWrappers.length) {
  prevBtn.addEventListener("click", () => setSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => setSlide(currentSlide + 1));
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => setSlide(Number(thumb.dataset.index)));
  });

  setInterval(() => setSlide(currentSlide + 1), 7000);
  setSlide(0);
}

// Hover zoom on main slide images
slideImages.forEach((img) => {
  img.addEventListener("mouseenter", () => {
    if (!zoomImg || !zoomPanel) return;
    zoomImg.src = img.src;
    zoomPanel.classList.add("has-image");
    zoomImg.classList.add("visible", "zoomed");
  });

  img.addEventListener("mousemove", (e) => {
    if (!zoomImg) return;
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    zoomImg.style.transformOrigin = `${x}% ${y}%`;
    zoomImg.classList.add("zoomed");
  });

  img.addEventListener("mouseleave", () => {
    if (!zoomImg) return;
    zoomImg.classList.remove("zoomed");
  });
});

// PROCESS TABS
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.dataset.tab;
    tabs.forEach((t) => t.classList.toggle("active", t === tab));
    panels.forEach((panel) => panel.classList.toggle("active", panel.id === id));
  });
});

// FAQ ACCORDION
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header");
  header.addEventListener("click", () => {
    const open = item.classList.contains("open");
    accordionItems.forEach((i) => i.classList.remove("open"));
    if (!open) item.classList.add("open");
  });
});

// APPLICATIONS ARROWS (scroll left/right)
const appsTrack = document.querySelector(".apps-track");
const appsPrev = document.querySelector(".apps-prev");
const appsNext = document.querySelector(".apps-next");

function scrollApps(dir) {
  if (!appsTrack) return;
  const amount = appsTrack.clientWidth * 0.75;
  appsTrack.scrollBy({ left: dir * amount, behavior: "smooth" });
}

appsPrev && appsPrev.addEventListener("click", () => scrollApps(-1));
appsNext && appsNext.addEventListener("click", () => scrollApps(1));

// Simple form handlers
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you shortly.");
    form.reset();
  });
});
