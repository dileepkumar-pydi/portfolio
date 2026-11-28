// Text remains visible without JavaScript or with reduced motion enabled.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle("reveal-pending", !isIntersecting);
    }
  }, { threshold: 0.05 });
  document.documentElement.classList.add("motion-enabled");
  document.querySelectorAll(".section-heading, .about-copy, .skill-group, .timeline-item, .backend-project, .education-entry, .achievement-card").forEach((element) => {
    if (element.getBoundingClientRect().top >= innerHeight) element.classList.add("reveal-pending");
    observer.observe(element);
  });
  reducedMotion.addEventListener("change", ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    document.documentElement.classList.remove("motion-enabled");
    document.querySelectorAll(".reveal-pending").forEach((element) => element.classList.remove("reveal-pending"));
  });
}
