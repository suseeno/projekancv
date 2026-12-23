const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const progressBar = document.querySelector(".scroll-progress");

function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  primaryNav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  primaryNav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
});

primaryNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (document.body.classList.contains("menu-open") &&
      !primaryNav.contains(event.target) &&
      !menuToggle.contains(event.target)) closeMenu();
});

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${(index % 3) * 65}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".portfolio-card");
const emptyMessage = document.querySelector(".filter-empty");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.classList.toggle("is-hidden", !matches);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    emptyMessage.hidden = visibleCount > 0;
  });
});

const previewDialog = document.querySelector(".preview-dialog");
const previewImage = previewDialog.querySelector("img");
const previewCaption = previewDialog.querySelector("figcaption");
const closeDialogButton = previewDialog.querySelector(".dialog-close");

document.querySelectorAll("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    previewImage.src = button.dataset.preview;
    previewImage.alt = button.dataset.title;
    previewCaption.textContent = button.dataset.title;
    previewDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

function closePreview() {
  previewDialog.close();
  document.body.classList.remove("dialog-open");
}
closeDialogButton.addEventListener("click", closePreview);
previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) closePreview();
});
previewDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const submitButton = contactForm.querySelector(".submit-button");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  submitButton.disabled = true;
  submitButton.innerHTML = "Mengirim pesan <span>…</span>";
  formStatus.textContent = "Pesan sedang dikirim…";
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Form submission failed (${response.status})`);
    contactForm.reset();
    formStatus.textContent = "Terima kasih! Pesan Anda berhasil dikirim.";
  } catch (error) {
    console.error("Unable to send contact form:", error);
    formStatus.textContent = "Pesan belum terkirim. Silakan coba lagi atau kirim email langsung.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Kirim pesan <span>↗</span>';
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
