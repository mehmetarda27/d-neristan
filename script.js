const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const header = document.querySelector(".site-header");

const iconPaths = {
  menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m13 5 7 7-7 7"/>',
  utensils: '<path d="M4 3v8"/><path d="M8 3v8"/><path d="M6 3v18"/><path d="M15 3c3 2 4 5 2 9l-2 3v6"/>',
  "calendar-check": '<path d="M7 3v4"/><path d="M17 3v4"/><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="m8 15 2 2 5-5"/>',
  "map-pin": '<path d="M12 21s7-5 7-11a7 7 0 0 0-14 0c0 6 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  flame: '<path d="M12 22c4-2 6-5 5-9-1-4-4-6-4-10-4 3-8 8-6 14 1 3 3 4 5 5z"/>',
  "flame-kindling": '<path d="M12 22c4-2 6-5 5-9-1-4-4-6-4-10-4 3-8 8-6 14 1 3 3 4 5 5z"/><path d="M5 22l14-5"/><path d="M19 22 5 17"/>',
  "chef-hat": '<path d="M7 21h10"/><path d="M6 17h12v4H6z"/><path d="M6 17c-3-2-2-7 2-7 1-5 8-5 9 0 4 0 5 5 1 7"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.8"/><path d="M16 3.2a4 4 0 0 1 0 7.6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "clock-3": '<circle cx="12" cy="12" r="9"/><path d="M12 12h5"/><path d="M12 7v5"/>',
  sparkles: '<path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z"/><path d="m5 15 .8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15z"/><path d="m19 13 .7 1.8 1.8.7-1.8.7L19 19l-.7-1.8-1.8-.7 1.8-.7L19 13z"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',
  wine: '<path d="M8 3h8l-1 8a3 3 0 0 1-6 0L8 3z"/><path d="M12 14v7"/><path d="M8 21h8"/>',
  leaf: '<path d="M20 4c-8 0-14 5-14 12 0 3 2 5 5 5 7 0 9-9 9-17z"/><path d="M6 20c3-5 7-8 12-10"/>',
  wheat: '<path d="M12 2v20"/><path d="M8 6c0 2 2 3 4 3"/><path d="M16 6c0 2-2 3-4 3"/><path d="M7 11c0 2 2 3 5 3"/><path d="M17 11c0 2-2 3-5 3"/>',
  beef: '<path d="M6 13c-3-2-2-7 2-8 5-2 12 0 13 5 1 6-5 10-11 9-3 0-5-2-4-6z"/><circle cx="10" cy="12" r="2"/><path d="M15 9c1 1 2 2 2 4"/>',
  sprout: '<path d="M12 22V10"/><path d="M12 10C8 5 4 5 3 5c0 4 4 7 9 5z"/><path d="M12 10c4-5 8-5 9-5 0 4-4 7-9 5z"/>',
  "brick-wall": '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M8 5v5"/><path d="M16 5v5"/><path d="M12 10v5"/><path d="M8 15v4"/><path d="M16 15v4"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 13l3-3"/><path d="M9 2h6"/><path d="M12 2v3"/>',
  sofa: '<path d="M5 12V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4"/><path d="M4 12h16a2 2 0 0 1 2 2v5H2v-5a2 2 0 0 1 2-2z"/><path d="M6 19v2"/><path d="M18 19v2"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>',
  car: '<path d="M7 17h10"/><path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M5 12h14"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.6a2 2 0 0 1-.6 1.8L7.7 9.3a16 16 0 0 0 7 7l1.2-1.2a2 2 0 0 1 1.8-.6l2.6.4a2 2 0 0 1 1.7 2z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/>',
  facebook: '<path d="M15 8h-2a2 2 0 0 0-2 2v3H8v4h3v5h4v-5h3l1-4h-4v-2a1 1 0 0 1 1-1h3V6h-4z"/>',
  twitter: '<path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.2 1.7-2.1-.8.5-1.6.8-2.5 1A4 4 0 0 0 12 8v.9A11.3 11.3 0 0 1 3.8 4.7a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.7-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.7 2.1 2.9 3.9 2.9A8 8 0 0 1 3 18.3 11.3 11.3 0 0 0 20.4 8v-.5c.7-.5 1.2-1 1.6-1.7z"/>',
};

const renderIcons = () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  document.querySelectorAll("i[data-lucide]").forEach((icon) => {
    const name = icon.dataset.lucide;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = iconPaths[name] || '<circle cx="12" cy="12" r="8"/>';
    icon.replaceWith(svg);
  });
};

const closeMenu = () => {
  navMenu.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Menüyü aç");
};

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px",
  }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 6, 4) * 55}ms`;
  revealObserver.observe(element);
});

document.querySelector(".reservation-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  const originalText = button.innerHTML;

  button.innerHTML = '<i data-lucide="check"></i> Talebiniz Alındı';
  button.disabled = true;
  renderIcons();

  setTimeout(() => {
    button.innerHTML = originalText;
    button.disabled = false;
    renderIcons();
  }, 2600);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("has-shadow", window.scrollY > 16);
});

window.addEventListener("load", () => {
  renderIcons();
});

renderIcons();
