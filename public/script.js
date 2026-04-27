// NAVEGACIÓN ENTRE PESTAÑAS
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const panes = {
    dashboard: document.getElementById('dashboard-view'),
    analytics: document.getElementById('analytics-view'),
    projects: document.getElementById('projects-view'),
    team: document.getElementById('team-view'),
    settings: document.getElementById('settings-view')
  };
  
  function setActiveTab(tabId) {
    // Actualizar classes de paneles
    Object.values(panes).forEach(pane => pane?.classList.remove('active'));
    if(panes[tabId]) panes[tabId].classList.add('active');
    
    // Actualizar estilos de navegación
    navItems.forEach(item => {
      item.classList.remove('active');
      const indicator = item.querySelector('.nav-indicator');
      if(indicator) indicator.remove();
    });
    const activeNav = Array.from(navItems).find(item => item.dataset.tab === tabId);
    if(activeNav) {
      activeNav.classList.add('active');
      if(!activeNav.querySelector('.nav-indicator')) {
        const newIndicator = document.createElement('div');
        newIndicator.className = 'nav-indicator';
        activeNav.appendChild(newIndicator);
      }
    }
  }
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const tab = item.dataset.tab;
      if(tab) setActiveTab(tab);
    });
  });
  
  // CHART.JS INIT (Gráfico profesional)
  const ctx = document.getElementById('revenueChart')?.getContext('2d');
  if(ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [{
          label: 'Ingresos (USD)',
          data: [12500, 18200, 22400, 26700, 31200, 41250],
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99,102,241,0.05)',
          borderWidth: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#4f46e5',
          pointRadius: 4,
          pointHoverRadius: 7,
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8 } },
          tooltip: { backgroundColor: '#0f172a', titleColor: '#f1f5f9', bodyColor: '#cbd5e1' }
        },
        scales: {
          y: { grid: { color: '#e2e8f0' }, ticks: { callback: (val) => '$' + val.toLocaleString() } }
        }
      }
    });
  }
  
  // Micro interacción: efecto hover en botón principal
  const primaryBtn = document.querySelector('.primary-btn');
  if(primaryBtn) {
    primaryBtn.addEventListener('mouseenter', () => {
      primaryBtn.style.transform = 'translateY(-2px)';
      primaryBtn.style.boxShadow = '0 12px 20px -12px #4f46e5';
    });
    primaryBtn.addEventListener('mouseleave', () => {
      primaryBtn.style.transform = 'translateY(0)';
      primaryBtn.style.boxShadow = '0 6px 12px -8px #4f46e5';
    });
  }
  
  // Simulación de cambio dinámico en KPI (efecto visual)
  setInterval(() => {
    const randomMetric = document.querySelector('.kpi-value');
    if(randomMetric && Math.random() > 0.7) {
      randomMetric.style.transform = 'scale(1.02)';
      setTimeout(() => randomMetric.style.transform = '', 200);
    }
  }, 4000);
});