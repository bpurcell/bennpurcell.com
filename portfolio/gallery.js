(() => {
  const cards = [...document.querySelectorAll('.work')];
  const links = [...document.querySelectorAll('.artwork')];
  const dialog = document.querySelector('.lightbox');
  const filters = document.querySelector('.filters');
  let activeLinks = links;
  let current = 0;
  let opener;
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (!button) return;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      cards.forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && card.dataset.medium !== button.dataset.filter;
        card.classList.remove('pending');
      });
      activeLinks = links.filter(link => !link.closest('.work').hidden);
      document.querySelector('.gallery-status').textContent = `${activeLinks.length} ${activeLinks.length === 1 ? 'artwork' : 'artworks'} shown.`;
    });
  }
  function show(index) {
    current = (index + activeLinks.length) % activeLinks.length;
    const link = activeLinks[current];
    const image = dialog.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    document.querySelector('#lightbox-title').textContent = link.dataset.title;
    document.querySelector('#lightbox-medium').textContent = link.dataset.medium;
    document.querySelector('#lightbox-description').textContent = link.dataset.description;
    const post = document.querySelector('#lightbox-post');
    post.hidden = !link.dataset.post;
    if (link.dataset.post) post.href = link.dataset.post;
    else post.removeAttribute('href');
    document.querySelector('#viewer-position').textContent = `${current + 1} / ${activeLinks.length}`;
    document.querySelector('#previous-work').disabled = activeLinks.length < 2;
    document.querySelector('#next-work').disabled = activeLinks.length < 2;
  }
  if (typeof dialog.showModal === 'function') {
    links.forEach(link => link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(activeLinks.indexOf(link));
      dialog.showModal();
      document.body.classList.add('viewer-open');
    }));
    document.querySelector('.close-viewer').addEventListener('click', () => dialog.close());
    document.querySelector('#previous-work').addEventListener('click', () => show(current - 1));
    document.querySelector('#next-work').addEventListener('click', () => show(current + 1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        show(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('viewer-open');
      opener?.focus();
    });
  }
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }), { threshold: .08 });
    cards.forEach(card => { card.classList.add('pending'); observer.observe(card); });
  }
})();
