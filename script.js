// Mobile menu
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Scroll reveal
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.tags.split(" ").includes(f);
      p.classList.toggle("hidden", !show);
      if (show) p.classList.add("visible");
    });
  })
);

// Copy email
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("tunktkyaw@gmail.com");
    copyBtn.textContent = "Copied ✓";
  } catch {
    copyBtn.textContent = "tunktkyaw@gmail.com";
  }
  setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
});

document.getElementById("year").textContent = new Date().getFullYear();

// ===================== Animations =====================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Stagger: hero items one after another; cards in a grid one after another
const stagger = (els, step) =>
  els.forEach((el, i) => {
    el.style.transitionDelay = `${i * step}ms`;
    // clear the delay once revealed so hover effects stay instant
    el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
  });
if (!reduceMotion) {
  stagger([...document.querySelectorAll(".hero > .reveal")], 110);
  stagger([...document.querySelectorAll(".projects > .project")].map((el, i) => el), 90);
  stagger([...document.querySelectorAll(".skills > .skill-card")], 70);
}

// Flow diagrams: number the steps so they light up in order
document.querySelectorAll(".flow").forEach((flow) => {
  let n = 0;
  flow.querySelectorAll(".node, .arrow").forEach((el) => {
    if (el.classList.contains("node")) el.style.setProperty("--i", n++);
    else el.style.setProperty("--i", n - 1);
  });
});

// Count-up stats when they scroll into view
const countUp = (el) => {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  if (reduceMotion) return;
  const start = performance.now();
  const dur = 1400;
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const statIO = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        statIO.unobserve(e.target);
      }
    }),
  { threshold: 0.4 }
);
document.querySelectorAll(".stats").forEach((el) => statIO.observe(el));

// Mouse-following spotlight on cards
document.querySelectorAll(".project, .skill-card").forEach((card) =>
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  })
);

// Reading progress bar + nav shadow
const progress = document.getElementById("progress");
const nav = document.querySelector(".nav");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  nav.classList.toggle("scrolled", scrollY > 8);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
