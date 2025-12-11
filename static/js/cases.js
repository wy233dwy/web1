document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('#cases-grid .card');
  const noResults = document.getElementById('no-results');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      let hasVisibleItems = false;

      caseCards.forEach(card => {
        const cardType = card.getAttribute('data-type');
        
        // Show/Hide logic
        if (filterValue === 'all' || cardType === filterValue) {
          card.style.display = 'block';
          // Trigger animation reset if needed, or just let it be
          card.style.animation = 'none';
          card.offsetHeight; /* trigger reflow */
          card.style.animation = 'reveal 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards';
          hasVisibleItems = true;
        } else {
          card.style.display = 'none';
        }
      });

      // Show/Hide Empty State
      if (hasVisibleItems) {
        noResults.style.display = 'none';
      } else {
        noResults.style.display = 'block';
        noResults.style.animation = 'none';
        noResults.offsetHeight;
        noResults.style.animation = 'reveal 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards';
      }
    });
  });
});
