const gallery = document.querySelector('[data-gallery]');
const controls = gallery.querySelector('[data-controls]');
const tabs = Array.from(controls.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
const rtl = getComputedStyle(controls).direction === 'rtl';

function select(index, moveFocus = false) {
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
  if (moveFocus) tabs[index].focus({ preventScroll: true });
  const item = tabs[index].getBoundingClientRect();
  const strip = controls.getBoundingClientRect();
  controls.scrollLeft += Math.min(0, item.left - strip.left) + Math.max(0, item.right - strip.right);
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => select(index));
  tab.addEventListener('keydown', (event) => {
    const advance = rtl ? -1 : 1;
    const destinations = {
      ArrowRight: (index + advance + tabs.length) % tabs.length,
      ArrowLeft: (index - advance + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    select(destinations[event.key], true);
  });
});

const status = gallery.querySelector('[role="status"]');
const step = (offset) => {
  const current = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
  const index = (current + offset + tabs.length) % tabs.length;
  select(index);
  status.textContent = tabs[index].textContent;
};
gallery.querySelector('[data-previous]').addEventListener('click', () => step(-1));
gallery.querySelector('[data-next]').addEventListener('click', () => step(1));

document.querySelectorAll('.display-title img').forEach((image) => {
  const showText = () => image.parentElement.classList.add('use-text');
  image.addEventListener('error', showText);
  if (image.complete && !image.naturalWidth) showText();
});
