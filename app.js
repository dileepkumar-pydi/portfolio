const navigationLinks = [...document.querySelectorAll(".header nav a")];
const sections = [...document.querySelectorAll("main > section[id]")];
const header = document.querySelector(".header");
let navigationFrame;

function updateNavigation() {
  let current = "home";
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= header.offsetHeight + 64) current = section.id;
  }
  // A short final section may never reach the header before scrolling stops.
  const atBottom = window.scrollY > 0 &&
    Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = sections[sections.length - 1].id;
  for (const link of navigationLinks) {
    if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  navigationFrame = null;
}
function scheduleNavigation() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", scheduleNavigation, { passive: true });
window.addEventListener("resize", scheduleNavigation);
window.addEventListener("hashchange", scheduleNavigation);
window.addEventListener("load", scheduleNavigation);
updateNavigation();
