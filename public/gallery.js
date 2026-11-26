const gallery = document.querySelector('[data-gallery]');
const controls = gallery.querySelector('[data-controls]');
const tabs = Array.from(controls.querySelectorAll('button'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

controls.setAttribute('role', 'tablist');
controls.setAttribute('aria-label', gallery.dataset.label);
controls.setAttribute('aria-orientation', 'vertical');

function select(index, moveFocus = false) {
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
  if (moveFocus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute('role', 'tab');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => select(index));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowDown: (index + 1) % tabs.length,
      ArrowUp: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    select(destinations[event.key], true);
  });
});

select(0);
controls.hidden = false;
