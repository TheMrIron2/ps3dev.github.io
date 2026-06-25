(() => {
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1500);
  }

  document.querySelectorAll('[data-copy-target]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      const text = target?.textContent.trim();
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        showToast('Clone command copied');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        showToast('Command selected');
      }
    });
  });

  const searchForm = document.getElementById('deepwiki-search');
  const searchInput = document.getElementById('deepwiki-query');

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    const wiki = 'https://deepwiki.com/ps3dev/PSL1GHT';

    if (!query) {
      window.location.href = wiki;
      return;
    }

    // DeepWiki does not expose a stable public search endpoint. Use a
    // site-restricted web search so the box remains useful and predictable.
    const scoped = `site:deepwiki.com/ps3dev/PSL1GHT ${query}`;
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(scoped)}`;
  });
})();
