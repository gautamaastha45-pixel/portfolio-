/* ===== EMEA Community Command Center ===== */

document.addEventListener('DOMContentLoaded', () => {
  initPillarTabs();
  initScrollReveal();
  initCountUp();
  initCharts();
  initNavHighlight();
  renderEMEAMap();
});

/* ===== PILLAR TABS ===== */
function initPillarTabs() {
  const tabs = document.querySelectorAll('.pillar-tab');
  const panels = document.querySelectorAll('.pillar-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.pillar;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`panel-${target}`).classList.add('active');
    });
  });
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const reveals = [
    ...document.querySelectorAll('.tier'),
    ...document.querySelectorAll('.flow-step'),
    ...document.querySelectorAll('.cadence-card'),
    ...document.querySelectorAll('.track-card'),
    ...document.querySelectorAll('.auto-card'),
    ...document.querySelectorAll('.metric-card'),
    ...document.querySelectorAll('.playbook-card'),
    ...document.querySelectorAll('.timeline-phase'),
    ...document.querySelectorAll('.approach-item'),
    ...document.querySelectorAll('.side-card'),
  ];

  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 40);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ===== COUNT UP ===== */
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target, parseInt(entry.target.dataset.count));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCount(el, target) {
  let current = 0;
  const step = target / (1000 / 16);
  function tick() {
    current += step;
    if (current >= target) { el.textContent = target; return; }
    el.textContent = Math.floor(current);
    requestAnimationFrame(tick);
  }
  tick();
}

/* ===== NAV ===== */
function initNavHighlight() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));

  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 50
      ? 'rgba(14, 14, 14, 0.96)'
      : 'rgba(14, 14, 14, 0.85)';
  });
}

/* ===== PALETTE (black + white + accent) ===== */
const C = {
  accent: '#3b9eff',
  accentSoft: 'rgba(59, 158, 255, 0.14)',
  accentFade: 'rgba(59, 158, 255, 0)',
  white: '#ffffff',
  gray1: '#b8b8b8',
  gray2: '#808080',
  gray3: '#484848',
  border: 'rgba(255,255,255,0.06)',
  text: '#808080',
};

/* ===== CHARTS ===== */
function initCharts() {
  Chart.defaults.color = C.text;
  Chart.defaults.borderColor = C.border;
  Chart.defaults.font.family = "'Inter', sans-serif";

  // Support bar chart
  const supportCtx = document.getElementById('support-chart');
  if (supportCtx) {
    new Chart(supportCtx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [{
          data: [12, 18, 8, 15, 10],
          backgroundColor: [
            C.gray3, C.accent, C.gray3, C.gray3, C.gray3,
          ],
          borderRadius: 3,
          borderSkipped: false,
          maxBarThickness: 20,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9 } } },
          y: { display: false }
        }
      }
    });
  }

  // Engagement line chart
  const engCtx = document.getElementById('engagement-chart');
  if (engCtx) {
    const ctx = engCtx.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 160);
    grad.addColorStop(0, C.accentSoft);
    grad.addColorStop(1, C.accentFade);

    new Chart(engCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          data: [5.2, 5.5, 5.8, 6.0, 6.3, 6.8, 7.0, 7.1, 7.3, 7.5, 7.6, 7.8],
          borderColor: C.accent,
          backgroundColor: grad,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointBackgroundColor: C.accent,
          pointHoverBorderColor: '#0e0e0e',
          pointHoverBorderWidth: 2,
          borderWidth: 1.5,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9 } } },
          y: {
            min: 4, max: 10,
            grid: { color: C.border },
            ticks: { font: { size: 9 }, stepSize: 2 }
          }
        },
        interaction: { intersect: false, mode: 'index' }
      }
    });
  }

  // Market radar chart
  const mktCtx = document.getElementById('market-chart');
  if (mktCtx) {
    new Chart(mktCtx, {
      type: 'radar',
      data: {
        labels: ['UK', 'France', 'Germany', 'NL', 'Spain', 'Nordics', 'Ireland', 'Italy'],
        datasets: [
          {
            label: 'Engagement',
            data: [85, 72, 78, 70, 55, 60, 50, 48],
            borderColor: C.accent,
            backgroundColor: 'rgba(35, 131, 226, 0.06)',
            borderWidth: 1.5,
            pointRadius: 2.5,
            pointBackgroundColor: C.accent,
          },
          {
            label: 'Growth',
            data: [60, 75, 65, 55, 70, 50, 80, 72],
            borderColor: C.gray2,
            backgroundColor: 'rgba(115, 115, 115, 0.04)',
            borderWidth: 1,
            pointRadius: 2.5,
            pointBackgroundColor: C.gray2,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              font: { size: 9 }, padding: 12,
              usePointStyle: true, pointStyleWidth: 6,
              color: C.gray2,
            }
          }
        },
        scales: {
          r: {
            beginAtZero: true, max: 100,
            grid: { color: C.border },
            angleLines: { color: C.border },
            pointLabels: { font: { size: 9 }, color: C.gray2 },
            ticks: { display: false }
          }
        }
      }
    });
  }
}

/* ===== EMEA MAP ===== */
function renderEMEAMap() {
  const container = document.getElementById('emea-map');
  if (!container) return;

  const cities = [
    { name: 'London', x: 34, y: 33, tier: 't1' },
    { name: 'Paris', x: 38, y: 40, tier: 't1' },
    { name: 'Berlin', x: 48, y: 32, tier: 't1' },
    { name: 'Amsterdam', x: 41, y: 30, tier: 't1' },
    { name: 'Dublin', x: 28, y: 30, tier: 't2' },
    { name: 'Madrid', x: 30, y: 52, tier: 't2' },
    { name: 'Stockholm', x: 52, y: 18, tier: 't2' },
    { name: 'Milan', x: 44, y: 44, tier: 't2' },
    { name: 'Copenhagen', x: 48, y: 24, tier: 't2' },
    { name: 'Barcelona', x: 36, y: 52, tier: 't2' },
    { name: 'Warsaw', x: 58, y: 30, tier: 't3' },
    { name: 'Istanbul', x: 72, y: 50, tier: 't3' },
    { name: 'Lisbon', x: 24, y: 54, tier: 't3' },
    { name: 'Helsinki', x: 58, y: 14, tier: 't3' },
    { name: 'Prague', x: 52, y: 36, tier: 't3' },
    { name: 'Dubai', x: 84, y: 60, tier: 't3' },
    { name: 'Oslo', x: 46, y: 16, tier: 't2' },
    { name: 'Zurich', x: 44, y: 40, tier: 't2' },
    { name: 'Vienna', x: 53, y: 38, tier: 't3' },
    { name: 'Munich', x: 48, y: 38, tier: 't1' },
  ];

  const svg = `
    <svg viewBox="0 0 100 75" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="rgba(240,240,240,0.035)"/>
          <stop offset="100%" stop-color="rgba(240,240,240,0.015)"/>
        </linearGradient>
      </defs>
      <path d="M44,8 L48,6 L52,8 L54,12 L56,16 L58,12 L60,8 L58,6 L55,5 L52,4 L48,5 L44,8Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <path d="M26,26 L30,24 L33,26 L35,30 L36,36 L33,38 L30,35 L28,30 L26,26Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <path d="M20,20 L25,15 L30,14 L32,18 L28,22 L24,24 L20,20Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <path d="M34,28 L42,25 L50,22 L55,20 L60,22 L65,25 L68,30 L70,35 L72,42 L68,46 L62,48 L55,50 L48,52 L40,54 L34,52 L28,55 L22,56 L20,52 L24,50 L28,48 L32,46 L34,44 L36,42 L38,38 L36,34 L34,30 L34,28Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <path d="M66,44 L72,42 L78,44 L82,48 L88,52 L90,58 L86,62 L80,60 L76,56 L72,50 L66,44Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <path d="M20,62 L30,60 L40,58 L50,60 L60,58 L70,62 L75,68 L65,72 L55,74 L45,74 L35,72 L25,68 L20,62Z" fill="url(#lg)" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
      <line x1="34" y1="33" x2="38" y2="40" stroke="rgba(35,131,226,0.06)" stroke-width="0.3"/>
      <line x1="34" y1="33" x2="41" y2="30" stroke="rgba(35,131,226,0.06)" stroke-width="0.3"/>
      <line x1="38" y1="40" x2="48" y2="32" stroke="rgba(35,131,226,0.06)" stroke-width="0.3"/>
      <line x1="41" y1="30" x2="48" y2="32" stroke="rgba(35,131,226,0.06)" stroke-width="0.3"/>
      <line x1="48" y1="32" x2="48" y2="38" stroke="rgba(35,131,226,0.06)" stroke-width="0.3"/>
      <line x1="34" y1="33" x2="28" y2="30" stroke="rgba(240,240,240,0.04)" stroke-width="0.3"/>
    </svg>
  `;

  container.innerHTML = svg;

  cities.forEach((city, i) => {
    const dot = document.createElement('div');
    dot.className = `map-dot ${city.tier}`;
    dot.style.left = `${city.x}%`;
    dot.style.top = `${city.y}%`;
    dot.innerHTML = `<span class="map-dot-label">${city.name}</span>`;
    dot.style.animationDelay = `${i * 0.12}s`;
    container.appendChild(dot);
  });
}
