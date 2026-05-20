
const menuBtn = document.querySelector('[data-menu-btn]');
const nav = document.querySelector('[data-nav]');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
}

document.querySelectorAll('.faq-item button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const list = item.parentElement;
    list.querySelectorAll('.faq-item').forEach((other) => {
      if (other !== item) other.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});

document.querySelectorAll('.lifecycle-step').forEach((step) => {
  step.addEventListener('click', () => {
    const root = step.closest('.lifecycle-container');
    const stepNumber = step.dataset.step;
    root.querySelectorAll('.lifecycle-step').forEach((item) => item.classList.remove('active'));
    root.querySelectorAll('.lifecycle-panel').forEach((panel) => panel.classList.remove('active'));
    step.classList.add('active');
    const panel = root.querySelector(`[data-panel="${stepNumber}"]`);
    if (panel) panel.classList.add('active');
  });
});
