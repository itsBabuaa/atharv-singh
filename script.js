const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenu(open) {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
  mobileMenu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 980) setMenu(false);
});

const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
progress.innerHTML = "<i></i>";
document.body.prepend(progress);

function updatePageChrome() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
  const available = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = available > 0 ? Math.min(window.scrollY / available, 1) : 0;
  progress.firstElementChild.style.transform = `scaleX(${ratio})`;
}

updatePageChrome();
window.addEventListener("scroll", updatePageChrome, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
revealItems.forEach((item) => {
  item.style.setProperty("--delay", `${Number(item.dataset.delay || 0)}ms`);
});

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -35px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const glow = document.querySelector(".cursor-glow");
if (glow && !reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    glow.style.opacity = "1";
  }, { passive: true });

  function animateGlow() {
    currentX += (targetX - currentX) * 0.09;
    currentY += (targetY - currentY) * 0.09;
    glow.style.transform = `translate3d(${currentX - 250}px, ${currentY - 250}px, 0)`;
    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

const supportsPointerEffects = !reducedMotion.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const abstractForm = document.querySelector("[data-abstract]");

if (supportsPointerEffects && abstractForm) {
  window.addEventListener("pointermove", (event) => {
    const bounds = abstractForm.getBoundingClientRect();
    const localX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const localY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    const x = localX - 0.5;
    const y = localY - 0.5;
    abstractForm.style.setProperty("--abstract-ry", `${x * 12}deg`);
    abstractForm.style.setProperty("--abstract-rx", `${-y * 8}deg`);
    abstractForm.style.setProperty("--abstract-x", `${localX * 100}%`);
    abstractForm.style.setProperty("--abstract-y", `${localY * 100}%`);
  }, { passive: true });
}

const storySteps = [...document.querySelectorAll("[data-story-step]")];
const storyMarkers = [...document.querySelectorAll(".story-progress span")];
const storyProgress = document.querySelector(".story-progress");

function activateStoryStep(step) {
  const index = Number(step.dataset.storyStep) - 1;
  storySteps.forEach((item) => item.classList.toggle("is-active", item === step));
  storyMarkers.forEach((marker, markerIndex) => marker.classList.toggle("is-current", markerIndex === index));
  storyProgress?.style.setProperty("--story-progress", `${(index / Math.max(storySteps.length - 1, 1)) * 100}%`);
}

if ("IntersectionObserver" in window && storySteps.length) {
  const storyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) activateStoryStep(entry.target);
    });
  }, { rootMargin: "-36% 0px -46%", threshold: 0 });
  storySteps.forEach((step) => storyObserver.observe(step));
}

if (supportsPointerEffects) {
  document.querySelectorAll("[data-tilt]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.setProperty("--rx", `${-y * 4}deg`);
      element.style.setProperty("--ry", `${x * 5}deg`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
    });
  });

  document.querySelectorAll(".repo-card:not(.repo-card-link), .skill-group, .skill-domain, .evidence-card, .experience, .metrics > div, .capability, .current-snapshot > div, .tech-card").forEach((element) => {
    element.classList.add("pointer-spotlight");
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      element.style.setProperty("--px", `${event.clientX - bounds.left}px`);
      element.style.setProperty("--py", `${event.clientY - bounds.top}px`);
    });
  });
}

const skillFilterButtons = [...document.querySelectorAll("[data-skill-filter]")];
const skillDomains = [...document.querySelectorAll("[data-skill-domain]")];
const skillCatalog = document.querySelector(".skill-catalog");

skillFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.skillFilter;
    skillFilterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    skillDomains.forEach((domain) => {
      domain.hidden = filter !== "all" && domain.dataset.skillDomain !== filter;
    });
    skillCatalog?.classList.toggle("is-filtered", filter !== "all");
  });
});

const skillInspector = document.querySelector("[data-skill-inspector]");
const skillItems = [...document.querySelectorAll(".skill-pills li[data-tech]")];

function inspectSkill(item) {
  skillItems.forEach((skill) => skill.classList.toggle("is-selected", skill === item));
  if (!skillInspector) return;
  const domain = item.closest("[data-skill-domain]");
  const sourceIcon = item.querySelector("iconify-icon");
  const targetIcon = skillInspector.querySelector("iconify-icon");
  const name = item.dataset.tech;
  const layer = domain?.querySelector("h3")?.textContent.trim() || "Technical capability";
  const applied = domain?.querySelector(".skill-use strong")?.textContent.trim() || "Applied across projects";
  if (sourceIcon && targetIcon) targetIcon.setAttribute("icon", sourceIcon.getAttribute("icon"));
  skillInspector.querySelector("span").textContent = layer;
  skillInspector.querySelector("strong").textContent = name;
  skillInspector.querySelector("p").textContent = `Applied in: ${applied}`;
}

skillItems.forEach((item) => {
  item.addEventListener("click", () => inspectSkill(item));
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      inspectSkill(item);
    }
  });
});

const demos = document.querySelectorAll("[data-demo]");
if ("IntersectionObserver" in window && demos.length) {
  const demoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
  }, { threshold: 0.08 });
  demos.forEach((demo) => demoObserver.observe(demo));
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
