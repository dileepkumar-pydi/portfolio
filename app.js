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

// A native button gives each card a keyboard-accessible highlight control.
let highlightedCard;
const cards = document.querySelectorAll(".backend-project, .achievement-card, .education-card, .role-card, .technology");
for (const card of cards) {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "card-highlight-toggle";
  toggle.textContent = `Highlight ${(card.querySelector("h3") || card.querySelector("span")).textContent.trim()}`;
  toggle.setAttribute("aria-pressed", "false");
  card.classList.add("highlightable-card");
  card.append(toggle);

  toggle.addEventListener("click", () => {
    const selected = highlightedCard !== card;
    if (highlightedCard) {
      highlightedCard.classList.remove("is-highlighted");
      highlightedCard.querySelector(".card-highlight-toggle").setAttribute("aria-pressed", "false");
    }
    highlightedCard = selected ? card : null;
    card.classList.toggle("is-highlighted", selected);
    toggle.setAttribute("aria-pressed", String(selected));
  });
  card.addEventListener("click", (event) => {
    if (event.target.closest("a, button") || window.getSelection().toString()) return;
    toggle.click();
  });
}
