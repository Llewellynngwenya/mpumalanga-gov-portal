// Mpumalanga Citizen Portal - shared scripts

// ---------- Slideshow (home page) ----------
const slideshowContainer = document.getElementById('slideshow-container');

if (slideshowContainer) {
  const slides = slideshowContainer.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let timer;

  function showSlide(index) {
    // Wrap around at both ends
    currentSlide = (index + slides.length) % slides.length;
    slideshowContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  document.querySelector('.prev').addEventListener('click', () => { showSlide(currentSlide - 1); restartTimer(); });
  document.querySelector('.next').addEventListener('click', () => { showSlide(currentSlide + 1); restartTimer(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); restartTimer(); }));

  showSlide(0);
  restartTimer();
}

// ---------- Services page: tabs and search ----------
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('[data-panel]');
const serviceSearch = document.getElementById('service-search');

function showPanel(name) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  panels.forEach(p => p.classList.toggle('hidden', p.dataset.panel !== name));
}

tabs.forEach(tab => tab.addEventListener('click', () => showPanel(tab.dataset.tab)));

function filterServices(query) {
  const q = query.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('[data-panel] .card').forEach(card => {
    const match = card.textContent.toLowerCase().includes(q);
    card.classList.toggle('hidden', !match);
    if (match) shown++;
  });
  // When searching, show every panel so matches from both tabs appear
  if (q) panels.forEach(p => p.classList.remove('hidden'));
  else showPanel('topics');
  const empty = document.getElementById('no-results');
  if (empty) empty.classList.toggle('hidden', shown > 0);
}

if (serviceSearch) {
  serviceSearch.addEventListener('input', e => filterServices(e.target.value));
  // Accept a search passed from the home page, e.g. services.html?q=grant
  const initial = new URLSearchParams(window.location.search).get('q');
  if (initial) {
    serviceSearch.value = initial;
    filterServices(initial);
  }
}
