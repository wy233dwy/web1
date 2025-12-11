document.addEventListener('DOMContentLoaded', () => {
  const points = window.__MAP_POINTS__ || [];
  const map = document.getElementById('map');
  const list = document.getElementById('location-list');
  
  if (!map || !list) return;

  // Generate dots
  points.forEach((p) => {
    const dot = document.createElement('div');
    dot.className = 'map-dot reveal';
    dot.dataset.id = p.id;
    dot.title = `${p.name} - ${p.type}`;
    
    // Use a pseudo-random position based on ID to keep it consistent across reloads
    // Simple hash function for demo purposes
    const hash = p.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const x = 20 + (hash * 137) % 60; // range 20-80%
    const y = 20 + (hash * 293) % 60; // range 20-80%
    
    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
    
    map.appendChild(dot);
  });

  const cards = list.querySelectorAll('.location-card');
  const dots = map.querySelectorAll('.map-dot');

  function activate(id) {
    cards.forEach(c => c.classList.toggle('active', c.dataset.id == id));
    dots.forEach(d => d.classList.toggle('active', d.dataset.id == id));
  }

  // Card Interactions
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => activate(card.dataset.id));
    card.addEventListener('mouseleave', () => activate(null));
    card.addEventListener('click', () => {
        // Optional: Trigger a pulse or focus on the dot
        activate(card.dataset.id);
    });
  });

  // Dot Interactions
  dots.forEach(dot => {
    dot.addEventListener('mouseenter', () => activate(dot.dataset.id));
    dot.addEventListener('mouseleave', () => activate(null));
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = list.querySelector(`.location-card[data-id="${dot.dataset.id}"]`);
      if (card) {
        // Navigate to detail page
        window.location.href = `/map/${dot.dataset.id}`;
      }
    });
  });
  
  // Clear selection when clicking on empty map area
  map.addEventListener('click', () => activate(null));
});
