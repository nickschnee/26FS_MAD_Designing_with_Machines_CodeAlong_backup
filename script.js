// Personal website scripts

const logo = document.querySelector('.logo');
let isSpinning = false;

logo.addEventListener('click', () => {
  if (isSpinning) return;
  isSpinning = true;
  logo.classList.add('spin-forward');
});

logo.addEventListener('animationend', () => {
  if (logo.classList.contains('spin-forward')) {
    logo.classList.remove('spin-forward');
    logo.classList.add('spin-backward');
  } else if (logo.classList.contains('spin-backward')) {
    logo.classList.remove('spin-backward');
    isSpinning = false;
  }
});

// Load and render portfolio data
fetch('data.json')
  .then(res => res.json())
  .then(projects => {
    projects.sort((a, b) => b.year - a.year);

    const portfolio = document.getElementById('portfolio');
    const filterBar = document.getElementById('filter-bar');

    function renderProjects(filter) {
      portfolio.innerHTML = '';
      const filtered = filter === 'all'
        ? projects
        : projects.filter(p => p.categories.includes(filter));

      filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <span class="card-emoji">${project.emoji}</span>
          <div class="card-content">
            <div class="card-title">${project.title}</div>
            <div class="card-description">${project.description}</div>
          </div>
          <span class="card-year">${project.year}</span>
        `;
        portfolio.appendChild(card);
      });
    }

    filterBar.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter-btn')) return;
      filterBar.querySelector('.active').classList.remove('active');
      e.target.classList.add('active');
      renderProjects(e.target.dataset.filter);
    });

    renderProjects('all');
  });
