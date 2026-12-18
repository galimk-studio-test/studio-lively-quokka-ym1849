import './styles.css';

const states = {
  loading: document.querySelector('#loading'),
  empty: document.querySelector('#empty'),
  error: document.querySelector('#error'),
  stale: document.querySelector('#stale'),
  data: document.querySelector('#data'),
};

/** @param {'loading'|'empty'|'error'|'stale'|'data'} state */
function showState(state) {
  for (const [name, panel] of Object.entries(states)) {
    panel.classList.toggle('is-visible', name === state);
  }
}

showState('data');

const heading = document.querySelector('#heading');
function applyThemeColor() {
  heading.style.color = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand-blue')
    .trim();
}

applyThemeColor();
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener('change', applyThemeColor);
const themeObserver = new MutationObserver(applyThemeColor);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// No instrument, date-range, or other shared context is relevant to this static title widget.
// The widget remains fully functional when FDC3 is unavailable in preview or standalone use.
if (typeof window.fdc3 !== 'undefined') {
  // Reserved for relevant FDC3 context if this widget's content becomes context-aware.
}
