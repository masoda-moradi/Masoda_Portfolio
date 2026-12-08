// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// MOBILE MENU
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// GALLERY
const extensions = ["jpg", "jpeg", "png", "webp", "gif"];
const allArtwork = [];

function buildGallery(folder, rootId, total, label) {
  const root = document.getElementById(rootId);

  if (!root) return;

  for (let i = 1; i <= total; i++) {
    const slot = document.createElement("div");
    slot.className = "gallery-slot";
    slot.textContent = String(i).padStart(2, "0");

    let found = false;

    extensions.forEach(ext => {
      const img = new Image();

      img.src = `assets/${folder}/${String(i).padStart(2, "0")}.${ext}`;
      img.alt = `${label} artwork ${i}`;

      img.onload = () => {
        if (found) return;

        found = true;
        slot.textContent = "";
        slot.appendChild(img);

        const entry = {
          src: img.src,
          caption: `${label} · ${i} of ${total}`
        };

        allArtwork.push(entry);

        img.addEventListener("click", () => openLightbox(entry));
      };
    });

    root.appendChild(slot);
  }
}

buildGallery("photoshop", "photoshopGallery", 20, "Photoshop");
buildGallery("illustrator", "illustratorGallery", 12, "Illustrator");

// LIGHTBOX
const lightbox = document.getElementById("lightbox");
const large = document.getElementById("lightboxImage");
const caption = document.getElementById("lightboxCaption");

let current = 0;

function showImage() {
  if (!allArtwork.length) return;

  const item = allArtwork[
    (current + allArtwork.length) % allArtwork.length
  ];

  large.src = item.src;
  caption.textContent = item.caption;
}

function openLightbox(item) {
  current = allArtwork.findIndex(x => x.src === item.src);

  showImage();

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

document.getElementById("lightboxPrev").addEventListener("click", () => {
  if (!allArtwork.length) return;
  current = (current - 1 + allArtwork.length) % allArtwork.length;
  showImage();
});

document.getElementById("lightboxNext").addEventListener("click", () => {
  if (!allArtwork.length) return;
  current = (current + 1) % allArtwork.length;
  showImage();
});

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

// KEYBOARD CONTROLS
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;

  if (e.key === "Escape") closeLightbox();

  if (e.key === "ArrowLeft") {
    current = (current - 1 + allArtwork.length) % allArtwork.length;
    showImage();
  }

  if (e.key === "ArrowRight") {
    current = (current + 1) % allArtwork.length;
    showImage();
  }
});