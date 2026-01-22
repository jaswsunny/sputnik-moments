// SPUTNIK MOMENTS - HORIZONTAL TIMELINE

document.addEventListener('DOMContentLoaded', () => {
  const timeline = document.getElementById('timeline');
  const modalOverlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  // Render timeline
  function renderTimeline() {
    timeline.innerHTML = sputnikMoments.map((moment, index) => `
      <div class="timeline-item" data-index="${index}">
        <div class="timeline-card">
          <div class="timeline-image" data-year="${moment.year.replace(/[a-z]/g, '')}">
            <img src="${moment.image}" alt="${moment.title}" onerror="this.classList.add('error'); this.parentElement.classList.add('no-image');">
          </div>
          <div class="timeline-content">
            <div class="timeline-date">${moment.date}</div>
            <h2 class="timeline-title">${moment.title}</h2>
            <p class="timeline-subtitle">${moment.subtitle}</p>
          </div>
        </div>
        <div class="timeline-dot"></div>
        <div class="timeline-year">${moment.year.replace(/[a-z]/g, '')}</div>
      </div>
    `).join('');
  }

  // Render modal content
  function renderModal(moment) {
    const quotesHtml = moment.quotes.map(quote => `
      <div class="quote">
        <p class="quote-text">${quote.text}</p>
        <p class="quote-attribution">${quote.attribution}</p>
      </div>
    `).join('');

    const sourcesHtml = moment.sources.map(source => `
      <li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.name}</a></li>
    `).join('');

    modalContent.innerHTML = `
      <div class="modal-image">
        <img src="${moment.image}" alt="${moment.title}" onerror="this.style.display='none';">
      </div>
      <div class="modal-body">
        <div class="modal-date">${moment.date}</div>
        <h2 class="modal-title">${moment.title}</h2>
        <p class="modal-subtitle">${moment.subtitle}</p>
        <p class="modal-description">${moment.description}</p>
        <div class="modal-quotes">
          ${quotesHtml}
        </div>
        <div class="modal-sources">
          <h4>Sources</h4>
          <ul>${sourcesHtml}</ul>
        </div>
      </div>
    `;
  }

  // Open modal
  function openModal(index) {
    const moment = sputnikMoments[index];
    renderModal(moment);
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close modal
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Event listeners
  timeline.addEventListener('click', (e) => {
    const item = e.target.closest('.timeline-item');
    if (item) {
      const index = parseInt(item.dataset.index, 10);
      openModal(index);
    }
  });

  modalClose.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // Horizontal scroll with mouse wheel
  const main = document.querySelector('main');
  main.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      main.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  // Initialize
  renderTimeline();
});
