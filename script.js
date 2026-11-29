// Keep the sidebar navigation in sync with the visible section.
const links = Array.from(document.querySelectorAll('nav a'));
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  let active = 0;
  sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= 120) active = index; });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
  links.forEach((link, index) => { link.classList.toggle('active', index === active); if (index === active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Discourage direct opening or dragging of the portrait only.
const portrait = document.querySelector(".portrait");
if (portrait) {
  portrait.addEventListener("contextmenu", event => event.preventDefault());
  portrait.addEventListener("dragstart", event => event.preventDefault());
}
