const slides = [
  {
    id: 1,
    region: "Swiss Alps · Switzerland",
    title: "SAINT\nANTONIEN",
    description:
      "A peaceful alpine village with sharp peaks, pine forests, and quiet trails. This remake follows the layout, movement, and mood of the reference clip.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
    thumb: "MARRAKECH"
  },
  {
    id: 2,
    region: "Japan Alps · Japan",
    title: "NAGANO\nPREFECTURE",
    description:
      "Temple roofs, lantern streets, and mountain energy. The main banner auto plays and can also be controlled with the preview cards and arrows.",
    image:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80",
    thumb: "NAGANO"
  },
  {
    id: 3,
    region: "Sahara Desert · Morocco",
    title: "MARRAKECH\nMEROUGA",
    description:
      "Golden dunes and cinematic depth. The left content block, button style, layered overlays, and side card motion are recreated here.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=80",
    thumb: "YOSEMITE"
  },
  {
    id: 4,
    region: "Sierra Nevada · USA",
    title: "YOSEMITE\nNATIONAL PARK",
    description:
      "Huge cliffs, bright sky, and strong contrast. The background crossfades while the foreground cards shift with scale and depth.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    thumb: "LOS LANCES"
  },
  {
    id: 5,
    region: "Tarifa · Spain",
    title: "LOS LANCES\nBEACH",
    description:
      "A moodier beach scene to match the visual rhythm of the video. The controls, progress rail, and slide number stay active during autoplay.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    thumb: "GIRONA"
  },
  {
    id: 6,
    region: "Catalonia · Spain",
    title: "GIRONA\nVALLEY",
    description:
      "A warmer valley and city frame to finish the loop. The code windows and yellow presentation background complete the same overall page composition.",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1600&q=80",
    thumb: "SAINT ANTONIEN"
  }
];

const slider = document.getElementById("heroSlider");
const heroBackground = document.getElementById("heroBackground");
const heroRegion = document.getElementById("heroRegion");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const previewRow = document.getElementById("previewRow");
const slideNumber = document.getElementById("slideNumber");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const heroCopy = document.getElementById("heroCopy");

let activeIndex = 0;
let autoTimer = null;
const autoDelay = 3200;

function restartProgress() {
  progressBar.classList.remove("playing");
  void progressBar.offsetWidth;
  progressBar.classList.add("playing");
}

function buildPreviewCards() {
  previewRow.innerHTML = "";

  for (let i = 0; i < 4; i += 1) {
    const slide = slides[(activeIndex + i + 1) % slides.length];
    const card = document.createElement("button");
    card.className = `preview-card${i === 0 ? " is-first" : ""}`;
    card.type = "button";
    card.style.transform = `scale(${1 - i * 0.04})`;
    card.style.zIndex = String(10 - i);
    card.style.animation = `cardIn 0.45s ease ${i * 0.07}s both`;
    card.style.setProperty("--bg", `linear-gradient(180deg, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.62) 100%), url(${slide.image})`);
    card.addEventListener("click", () => {
      activeIndex = slides.findIndex((item) => item.id === slide.id);
      renderSlide();
      startAutoplay();
    });

    const text = document.createElement("div");
    text.className = "card-text";
    text.innerHTML = `<small>Preview</small><strong>${slide.thumb}</strong>`;

    card.appendChild(text);
    previewRow.appendChild(card);
  }

  document.querySelectorAll(".preview-card").forEach((card) => {
    card.style.setProperty("position", "relative");
    card.style.setProperty("overflow", "hidden");
    card.style.setProperty("background", "transparent");
    card.style.setProperty("padding", "0");
    card.style.setProperty("appearance", "none");
    card.style.setProperty("outline", "none");
    card.style.setProperty("border-width", "1px");
    card.style.setProperty("border-style", "solid");
    card.style.setProperty("border-color", card.classList.contains("is-first") ? "rgba(245, 223, 77, 0.95)" : "rgba(255,255,255,0.2)");
    card.style.setProperty("backgroundImage", card.style.getPropertyValue("--bg"));
    card.style.setProperty("backgroundSize", "cover");
    card.style.setProperty("backgroundPosition", "center");
  });
}

function animateCopy() {
  heroCopy.classList.remove("copy-animate");
  void heroCopy.offsetWidth;
  heroCopy.classList.add("copy-animate");
}

function renderSlide() {
  const slide = slides[activeIndex];
  slider.classList.add("switching");

  heroBackground.style.opacity = "0.82";
  setTimeout(() => {
    heroBackground.style.backgroundImage = `url(${slide.image})`;
    heroBackground.style.opacity = "1";
    slider.classList.remove("switching");
  }, 120);

  heroRegion.textContent = slide.region;
  heroTitle.textContent = slide.title;
  heroDescription.textContent = slide.description;
  slideNumber.textContent = String(slide.id);

  animateCopy();
  buildPreviewCards();
  restartProgress();
}

function startAutoplay() {
  if (autoTimer) {
    clearInterval(autoTimer);
  }
  autoTimer = setInterval(() => {
    activeIndex = (activeIndex + 1) % slides.length;
    renderSlide();
  }, autoDelay);
}

prevBtn.addEventListener("click", () => {
  activeIndex = (activeIndex - 1 + slides.length) % slides.length;
  renderSlide();
  startAutoplay();
});

nextBtn.addEventListener("click", () => {
  activeIndex = (activeIndex + 1) % slides.length;
  renderSlide();
  startAutoplay();
});

slider.addEventListener("mouseenter", () => {
  if (autoTimer) {
    clearInterval(autoTimer);
  }
});

slider.addEventListener("mouseleave", () => {
  startAutoplay();
});

const style = document.createElement("style");
style.textContent = `
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
  }
}
`;
document.head.appendChild(style);

renderSlide();
startAutoplay();
