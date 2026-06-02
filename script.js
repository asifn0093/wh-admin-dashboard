// ===== ELEMENT REFS =====
const sidebar      = document.getElementById('sidebar');
const menuBtn      = document.getElementById('menu_bar');
const closeBtn     = document.getElementById('close-btn');
const themeToggler = document.getElementById('theme-toggler');
const lightIcon    = document.getElementById('light-icon');
const darkIcon     = document.getElementById('dark-icon');
const notifBtn     = document.getElementById('notif-btn');
const notifDropdown = document.getElementById('notif-dropdown');
const notifWrap    = document.getElementById('notif-wrap');
const markAllRead  = document.getElementById('mark-all-read');
const orderSearch  = document.getElementById('order-search');
const ordersTable  = document.getElementById('orders-table');
const visibleCount = document.getElementById('visible-count');
const dateInput    = document.getElementById('date-input');

// ===== DATE =====
const today = new Date().toISOString().split('T')[0];
if (dateInput) dateInput.value = today;

// ===== SIDEBAR =====
if (menuBtn) {
  menuBtn.addEventListener('click', () => sidebar.classList.add('show'));
}
if (closeBtn) {
  closeBtn.addEventListener('click', () => sidebar.classList.remove('show'));
}
document.addEventListener('click', (e) => {
  if (sidebar.classList.contains('show') &&
      !sidebar.contains(e.target) &&
      e.target !== menuBtn) {
    sidebar.classList.remove('show');
  }
});

// ===== THEME TOGGLE =====
// Safe localStorage wrapper — works from file:// and http://
const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, val) {
    try { localStorage.setItem(key, val); } catch { /* no-op */ }
  }
};

// ===== NOTIFICATIONS =====
notifBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  notifDropdown.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!notifWrap.contains(e.target)) notifDropdown.classList.remove('open');
});

markAllRead.addEventListener('click', () => {
  document.querySelectorAll('.notif-item.unread').forEach(item => {
    item.classList.remove('unread');
    item.querySelector('.notif-dot').style.background = 'var(--clr-info-light)';
  });
  const badge = document.querySelector('.notif-badge');
  if (badge) badge.textContent = '0';
});

// ===== PROGRESS RINGS =====
function animateRings() {
  document.querySelectorAll('.progress').forEach(el => {
    const percent = parseInt(el.dataset.percent, 10);
    const circumference = 2 * Math.PI * 35;
    const offset = circumference - (percent / 100) * circumference;
    const ring = el.querySelector('.progress-ring');
    if (ring) {
      setTimeout(() => { ring.style.strokeDashoffset = offset; }, 300);
    }
  });
}
animateRings();

// ===== CHART.JS =====
let revenueChart;

const weeklyData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  sales:    [4200, 5800, 3900, 7100, 6300, 8900, 7500],
  expenses: [2100, 3200, 2800, 3900, 3100, 4200, 3800],
};
const monthlyData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  sales:    [28000, 32000, 27500, 41000, 38000, 52000, 47000, 61000, 55000, 70000, 66000, 80000],
  expenses: [14000, 18000, 15000, 22000, 20000, 27000, 25000, 31000, 28000, 35000, 33000, 40000],
};

function getChartColors(dark) {
  return {
    grid: dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
    text: '#8896ab',
  };
}

function buildChart(data, dark) {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const colors = getChartColors(dark);

  const salesGrad = ctx.createLinearGradient(0, 0, 0, 240);
  salesGrad.addColorStop(0, 'rgba(108,99,255,0.25)');
  salesGrad.addColorStop(1, 'rgba(108,99,255,0)');

  const expGrad = ctx.createLinearGradient(0, 0, 0, 240);
  expGrad.addColorStop(0, 'rgba(255,77,106,0.18)');
  expGrad.addColorStop(1, 'rgba(255,77,106,0)');

  if (revenueChart) revenueChart.destroy();

  revenueChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Sales',
          data: data.sales,
          borderColor: '#6c63ff',
          backgroundColor: salesGrad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#6c63ff',
          pointRadius: 4,
          pointHoverRadius: 7,
        },
        {
          label: 'Expenses',
          data: data.expenses,
          borderColor: '#ff4d6a',
          backgroundColor: expGrad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#ff4d6a',
          pointRadius: 4,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            boxWidth: 12,
            boxHeight: 12,
            borderRadius: 6,
            usePointStyle: true,
            pointStyle: 'circle',
            color: colors.text,
            font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 },
          },
        },
        tooltip: {
          backgroundColor: dark ? '#1e2235' : '#fff',
          titleColor: dark ? '#e4e8f5' : '#1a1f36',
          bodyColor: dark ? '#8896ab' : '#6b7894',
          borderColor: dark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 10,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: colors.grid, drawBorder: false },
          ticks: { color: colors.text, font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } },
        },
        y: {
          grid: { color: colors.grid, drawBorder: false },
          ticks: {
            color: colors.text,
            font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 },
            callback: (v) => '$' + (v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v),
          },
          beginAtZero: true,
        },
      },
    },
  });

  // Force resize so chart fills its container correctly
  setTimeout(() => { if (revenueChart) revenueChart.resize(); }, 100);
}

function updateChartTheme(dark) {
  const active = document.querySelector('.chart-btn.active');
  const period = active ? active.dataset.period : 'weekly';
  buildChart(period === 'monthly' ? monthlyData : weeklyData, dark);
}

// Build chart after DOM is fully painted
const isDarkOnLoad = document.body.classList.contains('dark-theme-variables');
// Use requestAnimationFrame to ensure layout is complete before measuring canvas
requestAnimationFrame(() => {
  buildChart(weeklyData, isDarkOnLoad);
});

// Also rebuild on window resize so chart stays proportional
window.addEventListener('resize', () => {
  if (revenueChart) revenueChart.resize();
});

// Period toggle
document.querySelectorAll('.chart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const dark = document.body.classList.contains('dark-theme-variables');
    buildChart(btn.dataset.period === 'monthly' ? monthlyData : weeklyData, dark);
  });
});

// ===== TABLE SORT =====
let sortCol = -1, sortAsc = true;

document.querySelectorAll('thead th.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const col = parseInt(th.dataset.col, 10);
    if (sortCol === col) { sortAsc = !sortAsc; }
    else { sortCol = col; sortAsc = true; }

    document.querySelectorAll('thead th').forEach(h => {
      h.classList.remove('sorted-asc', 'sorted-desc');
    });
    th.classList.add(sortAsc ? 'sorted-asc' : 'sorted-desc');

    const tbody = ordersTable.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.sort((a, b) => {
      const aText = a.cells[col].textContent.trim();
      const bText = b.cells[col].textContent.trim();
      const aNum = parseFloat(aText.replace(/[^0-9.-]/g, ''));
      const bNum = parseFloat(bText.replace(/[^0-9.-]/g, ''));
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return sortAsc ? aNum - bNum : bNum - aNum;
      }
      return sortAsc ? aText.localeCompare(bText) : bText.localeCompare(aText);
    });
    rows.forEach(row => tbody.appendChild(row));
  });
});

// ===== TABLE SEARCH =====
function filterTable() {
  const q = orderSearch.value.toLowerCase();
  const rows = ordersTable.querySelectorAll('tbody tr');
  let count = 0;
  rows.forEach(row => {
    const match = row.textContent.toLowerCase().includes(q);
    row.style.display = match ? '' : 'none';
    if (match) count++;
  });
  if (visibleCount) visibleCount.textContent = count;
}

if (orderSearch) orderSearch.addEventListener('input', filterTable);

// ===== SIDEBAR LINK HIGHLIGHT =====
document.querySelectorAll('aside .sidebar a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.classList.contains('logout-link')) return;
    e.preventDefault();
    document.querySelectorAll('aside .sidebar a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    if (window.innerWidth <= 960) sidebar.classList.remove('show');
  });
});
