document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  function activateTab(targetId) {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.target === targetId));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === targetId));
  }
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.target));
  });
  function checkHash() {
    if (location.hash === '#day-1215-a') activateTab('day-1215-a');
    if (location.hash === '#day-1215-b') activateTab('day-1215-b');
  }
  checkHash();
  window.addEventListener('hashchange', checkHash);

  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '已複製';
        setTimeout(() => btn.textContent = orig, 1500);
      } catch (e) {
        btn.textContent = '請手動複製';
      }
    });
  });
});
