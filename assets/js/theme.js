(() => {
  const storageKey = 'archive-theme';
  const themes = ['red-room', 'charcoal', 'white'];
  const root = document.documentElement;

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (themes.includes(savedTheme)) root.dataset.theme = savedTheme;
  } catch {
    // Theme switching is still available when storage is disabled.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.querySelector('#theme-trigger');
    const dialog = document.querySelector('#theme-dialog');
    if (!trigger || !dialog) return;

    const options = [...dialog.querySelectorAll('[data-theme-choice]')];

    function updateOptions() {
      for (const option of options) {
        option.setAttribute('aria-pressed', option.dataset.themeChoice === root.dataset.theme);
      }
    }

    updateOptions();
    trigger.hidden = false;

    trigger.addEventListener('click', () => {
      dialog.showModal();
      dialog.querySelector('[aria-pressed="true"]')?.focus();
    });

    for (const option of options) {
      option.addEventListener('click', () => {
        root.dataset.theme = option.dataset.themeChoice;
        updateOptions();
        try {
          localStorage.setItem(storageKey, root.dataset.theme);
        } catch {
          // Keep the selected theme for the current page.
        }
        dialog.close();
      });
    }
  });
})();
