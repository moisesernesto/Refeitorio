
// ============================================================
//  Fila do Refeitorio — Lógica Principal
//  frontend/js/app.js
// ============================================================

// ── Menu de comida ───────────────────────────────────────────
const MENU = {
  refeicao: [
    { icon: '🍲', name: 'Funge com Muamba de Peixe',    price: '550 Kz' },
    { icon: '🫕', name: 'Funge com Calulu de Carne',     price: '600 Kz' },
    { icon: '🍗', name: 'Frango Grelhado + Arroz + Salada', price: '650 Kz' },
    { icon: '🐟', name: 'Peixe Frito + Funge + Feijão', price: '600 Kz' },
    { icon: '🥩', name: 'Bife de Vaca + Batata Frita',  price: '750 Kz' },
    { icon: '🍖', name: 'Costeleta de Porco + Arroz',   price: '700 Kz' },
    { icon: '🍛', name: 'Arroz com Feijão + Ovo Frito', price: '450 Kz' },
    { icon: '🥘', name: 'Feijoada Angolana',             price: '600 Kz' },
    { icon: '🫔', name: 'Dobrada com Arroz Branco',      price: '650 Kz' },
    { icon: '🥗', name: 'Prato Vegetariano + Arroz',     price: '450 Kz' },
  ],
  sandes: [
    { icon: '🥙', name: 'Sandes de Frango Grelhado',    price: '350 Kz' },
    { icon: '🥪', name: 'Sandes de Atum com Alface',    price: '320 Kz' },
    { icon: '🥪', name: 'Sandes de Presunto + Queijo',  price: '380 Kz' },
    { icon: '🧆', name: 'Sandes de Carne Moída',        price: '400 Kz' },
    { icon: '🥚', name: 'Sandes de Ovo + Tomate',       price: '280 Kz' },
    { icon: '🌭', name: 'Cachorro Quente Especial',      price: '350 Kz' },
    { icon: '🍔', name: 'Mini Hambúrguer + Batata',      price: '500 Kz' },
    { icon: '🫓', name: 'Tosta Mista (Queijo + Presunto)', price: '300 Kz' },
  ],
  sumos: [
    { icon: '🥭', name: 'Sumo de Manga Natural',   price: '150 Kz' },
    { icon: '🍍', name: 'Sumo de Ananás Natural',  price: '150 Kz' },
    { icon: '🍊', name: 'Sumo de Laranja Natural', price: '150 Kz' },
    { icon: '🍉', name: 'Sumo de Melancia',        price: '150 Kz' },
    { icon: '🌿', name: 'Sumo de Múcua',           price: '200 Kz' },
    { icon: '🍋', name: 'Limonada com Hortelã',    price: '180 Kz' },
    { icon: '🫙', name: 'Água Mineral (500ml)',     price: '100 Kz' },
    { icon: '🥤', name: 'Refrigerante (lata)',      price: '200 Kz' },
    { icon: '☕', name: 'Chá Quente',        price: '100 Kz' },
    { icon: '🧃', name: 'Sumo de Caixinha',         price: '150 Kz' },
  ],
  extras: [
    { icon: '🍟', name: 'Batata Frita Porção',     price: '250 Kz' },
    { icon: '🥚', name: 'Ovo Estrelado',            price: '120 Kz' },
    { icon: '🍞', name: 'Pão com Manteiga',         price: '100 Kz' },
    { icon: '🧀', name: 'Fatia de Queijo Extra',    price: '150 Kz' },
    { icon: '🥑', name: 'Abacate Temperado',        price: '200 Kz' },
    { icon: '🫘', name: 'Feijão Frito Extra',        price: '150 Kz' },
    { icon: '🌶️', name: 'Molho Piri-Piri',          price: '80 Kz'  },
    { icon: '🍌', name: 'Banana / Fruta do Dia',    price: '100 Kz' },
  ],
};

// ── Estado da aplicação ──────────────────────────────────────
let currentUser    = null;
let currentPage    = 'dashboard';
let darkMode       = localStorage.getItem('fdr_dark') !== 'false';
let selectedItem   = '';
let currentCat     = 'refeicao';
let autoRefreshInt = null;

// ── Inicialização ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  setLang(currentLang);

  // Verificar sessão guardada
  const token = localStorage.getItem('fdr_token');
  const user  = localStorage.getItem('fdr_user');
  if (token && user) {
    currentUser = JSON.parse(user);
    launchApp();
  }

  // Relógio
  startClock();
});

// ── Tema ─────────────────────────────────────────────────────
function applyTheme() {
  document.body.classList.toggle('light', !darkMode);
  const icon = document.getElementById('theme-icon');
  if (icon) icon.className = darkMode ? 'ti ti-sun' : 'ti ti-moon';
}
function toggleDark() {
  darkMode = !darkMode;
  localStorage.setItem('fdr_dark', darkMode);
  applyTheme();
}

// ── Relógio ──────────────────────────────────────────────────
function startClock() {
  function update() {
    const el = document.getElementById('live-clock');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString(
      currentLang === 'pt' ? 'pt-AO' : 'en-GB',
      { weekday: 'long', day: 'numeric', month: 'long' }
    ) + ' · ' + now.toLocaleTimeString();
  }
  update();
  setInterval(update, 1000);
}

// ── Alertas ──────────────────────────────────────────────────
function showAlert(id, msg, type = 'success') {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert alert-${type} show`;
  el.textContent = msg;
  setTimeout(() => el.classList.remove('show'), 3500);
}

// ── AUTH ─────────────────────────────────────────────────────
function switchAuthTab(tab) {
  ['login', 'register', 'recover'].forEach(t => {
    document.getElementById('form-' + t).classList.toggle('hidden', t !== tab);
    const tabEl = document.getElementById('tab-' + t);
    if (tabEl) tabEl.classList.toggle('active', t === tab);
  });
}

async function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  if (!email || !pass) { showAlert('login-alert', t('err_fields'), 'error'); return; }
  try {
    const res = await Auth.login(email, pass);
    localStorage.setItem('fdr_token', res.token);
    localStorage.setItem('fdr_user',  JSON.stringify(res.user));
    currentUser = res.user;
    launchApp();
  } catch (err) {
    showAlert('login-alert', err.message || t('err_login'), 'error');
  }
}

async function doRegister() {
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-pass').value;
  const role  = document.getElementById('reg-role').value;
  if (!name || !email || !pass) { showAlert('reg-alert', t('err_fields'), 'error'); return; }
  try {
    const res = await Auth.register(name, email, pass, role);
    localStorage.setItem('fdr_token', res.token);
    localStorage.setItem('fdr_user',  JSON.stringify(res.user));
    currentUser = res.user;
    launchApp();
  } catch (err) {
    showAlert('reg-alert', err.message, 'error');
  }
}

async function doRecover() {
  const email = document.getElementById('rec-email').value.trim();
  if (!email) { showAlert('rec-alert', t('err_fields'), 'error'); return; }
  try {
    await Auth.recover(email);
    showAlert('rec-alert', t('msg_recover'), 'success');
  } catch (err) {
    showAlert('rec-alert', err.message, 'error');
  }
}

async function doLogout() {
  try { await Auth.logout(); } catch (_) {}
  localStorage.removeItem('fdr_token');
  localStorage.removeItem('fdr_user');
  currentUser = null;
  clearInterval(autoRefreshInt);
  document.getElementById('app').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  switchAuthTab('login');
}

// ── Lançar app após login ─────────────────────────────────────
function launchApp() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');

  const u = currentUser;
  document.getElementById('top-name').textContent   = u.name;
  document.getElementById('top-role').textContent   = t('role_' + u.role);
  document.getElementById('top-avatar').textContent = u.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  const isAdmin   = u.role === 'admin';
  const isCashier = u.role === 'cashier' || u.role === 'admin';
  document.querySelectorAll('.admin-only').forEach(el   => el.classList.toggle('hidden', !isAdmin));
  document.querySelectorAll('.cashier-only').forEach(el => el.classList.toggle('hidden', !isCashier));

  renderMenuGrid();
  showPage('dashboard');
  setLang(currentLang);

  // Auto-refresh do painel a cada 15s
  clearInterval(autoRefreshInt);
  autoRefreshInt = setInterval(() => {
    if (currentPage === 'dashboard') loadDashboard();
    if (currentPage === 'cashier')   loadCashier();
  }, 15000);
}

// ── Navegação ─────────────────────────────────────────────────
function showPage(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  const loaders = {
    dashboard: loadDashboard,
    queue:     loadQueue,
    cashier:   loadCashier,
    users:     loadUsers,
    reports:   loadReports,
  };
  if (loaders[page]) loaders[page]();
}

// ── Helpers de renderização ───────────────────────────────────
function badgeClass(type)   { return { normal: 'badge-normal', priority: 'badge-priority', special: 'badge-special' }[type] || 'badge-normal'; }
function statusClass(status){ return { done: 'badge-done', called: 'badge-called', waiting: 'badge-normal', skipped: 'badge-done' }[status] || 'badge-normal'; }
function statusLabel(status){ return t(status) || status; }
function elapsed(dateStr)   { return Math.max(0, Math.round((Date.now() - new Date(dateStr).getTime()) / 60000)); }

function queueItemHTML(tk) {
  return `
    <div class="queue-item">
      <div class="q-num">${tk.num}</div>
      <div class="q-info">
        <div class="q-name">${tk.user_name || tk.name || '—'}</div>
        <div class="q-sub">${tk.item} · <span class="badge ${badgeClass(tk.type)}">${t(tk.type)}</span></div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
        <span class="badge ${statusClass(tk.status)}">${statusLabel(tk.status)}</span>
        <div class="q-time">${elapsed(tk.created_at)}min</div>
      </div>
    </div>`;
}

// ── Dashboard ─────────────────────────────────────────────────
async function loadDashboard() {
  try {
    const s = await Tickets.stats();
    document.getElementById('stat-waiting').textContent  = s.waiting;
    document.getElementById('stat-served').textContent   = s.done;
    document.getElementById('stat-priority').textContent = s.priority;

    if (s.calling) {
      document.getElementById('dash-num').textContent  = s.calling.num;
      document.getElementById('dash-name').textContent = s.calling.user_name || '—';
    } else {
      document.getElementById('dash-num').textContent  = '---';
      document.getElementById('dash-name').textContent = '—';
    }

    // Fila recente
    const tickets = await Tickets.list();
    const recent  = tickets.slice(-6).reverse();
    const ql = document.getElementById('dash-queue-list');
    ql.innerHTML = recent.length === 0
      ? `<div class="empty-state"><i class="ti ti-inbox"></i>${t('no_queue')}</div>`
      : recent.map(queueItemHTML).join('');

  } catch (err) {
    console.error('Dashboard error:', err);
  }

  // Gráfico estático ilustrativo
  const hours = ['8h','9h','10h','11h','12h','13h','14h'];
  const vals  = [3, 8, 12, 15, 18, 10, 5];
  const max   = Math.max(...vals);
  document.getElementById('bar-chart').innerHTML = vals.map((v, i) =>
    `<div class="bar-wrap">
      <div class="bar-val">${v}</div>
      <div class="bar" style="height:${Math.max(8, Math.round(v/max*100))}px"></div>
      <div class="bar-label">${hours[i]}</div>
    </div>`
  ).join('');
}

// ── Fila de espera ────────────────────────────────────────────
async function loadQueue() {
  const status = document.getElementById('filter-status')?.value || 'all';
  const type   = document.getElementById('filter-type')?.value   || 'all';
  const wrap   = document.getElementById('queue-table-wrap');
  wrap.innerHTML = `<div class="empty-state"><i class="ti ti-loader ti-spin"></i>${t('loading')}</div>`;
  try {
    const tickets = await Tickets.list(status, type);
    if (tickets.length === 0) {
      wrap.innerHTML = `<div class="empty-state"><i class="ti ti-inbox"></i>${t('no_queue')}</div>`;
      return;
    }
    wrap.innerHTML = `
      <table>
        <thead><tr>
          <th>#</th><th>${t('fullname')}</th><th>${t('meal_choice')}</th>
          <th>${t('ticket_type')}</th><th>Status</th><th>Hora</th>
        </tr></thead>
        <tbody>
          ${tickets.map(tk => `
            <tr>
              <td class="mono" style="font-weight:700;color:var(--accent)">${tk.num}</td>
              <td>${tk.user_name || '—'}</td>
              <td>${tk.item}</td>
              <td><span class="badge ${badgeClass(tk.type)}">${t(tk.type)}</span></td>
              <td><span class="badge ${statusClass(tk.status)}">${statusLabel(tk.status)}</span></td>
              <td class="mono text-xs">${new Date(tk.created_at).toLocaleTimeString()}</td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  } catch (err) {
    wrap.innerHTML = `<div class="empty-state" style="color:var(--danger)">${err.message}</div>`;
  }
}

// ── Menu de comida ────────────────────────────────────────────
function renderMenuGrid(cat = currentCat) {
  currentCat = cat;
  selectedItem = '';
  document.getElementById('selected-display').classList.add('hidden');

  const items = MENU[cat] || [];
  document.getElementById('menu-grid').innerHTML = items.map(item =>
    `<div class="menu-option" onclick="selectItem('${item.name.replace(/'/g,"\\'")}', this)">
      <div class="m-icon">${item.icon}</div>
      <div class="m-name">${item.name}</div>
      <div class="m-price">${item.price}</div>
    </div>`
  ).join('');
}

function selectMenuCat(cat, el) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderMenuGrid(cat);
}

function selectItem(name, el) {
  document.querySelectorAll('.menu-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedItem = name;
  const sd = document.getElementById('selected-display');
  sd.classList.remove('hidden');
  document.getElementById('selected-text').textContent = name;
}

// ── Obter senha ───────────────────────────────────────────────
async function requestTicket() {
  if (!selectedItem) { showAlert('ticket-alert', t('err_select_item'), 'error'); return; }
  const type = document.getElementById('ticket-type').value;
  try {
    const tk  = await Tickets.create(type, selectedItem);
    const pos = 1; // posição simplificada — em produção calcular da lista

    document.getElementById('my-ticket-num').textContent  = tk.num;
    document.getElementById('my-ticket-info').textContent = `${tk.item} · ${t(tk.type)}`;
    document.getElementById('my-pos-text').textContent    = `1ª ${t('pos_text')}~5${t('pos_min')}`;
    document.getElementById('my-progress').style.width    = '90%';
    document.getElementById('my-ticket-card').classList.remove('hidden');
    showAlert('ticket-alert', `${t('msg_ticket_ok')} — #${tk.num}`, 'success');
  } catch (err) {
    showAlert('ticket-alert', err.message, 'error');
  }
}

// ── Operador de Caixa ─────────────────────────────────────────
async function loadCashier() {
  try {
    const s = await Tickets.stats();
    if (s.calling) {
      document.getElementById('cashier-num').textContent  = s.calling.num;
      document.getElementById('cashier-name').textContent = s.calling.user_name || '—';
    } else {
      document.getElementById('cashier-num').textContent  = '---';
      document.getElementById('cashier-name').textContent = '—';
    }
    const tickets = await Tickets.list('waiting');
    const list    = document.getElementById('cashier-queue-list');
    list.innerHTML = tickets.length === 0
      ? `<div class="empty-state" style="padding:1.5rem"><i class="ti ti-inbox"></i>${t('no_queue')}</div>`
      : tickets.map(queueItemHTML).join('');
  } catch (err) { console.error(err); }
}

async function callNext() {
  try {
    const res = await Tickets.callNext();
    if (res.ticket) {
      document.getElementById('cashier-num').textContent  = res.ticket.num;
      document.getElementById('cashier-name').textContent = res.ticket.user_name || '—';
      document.getElementById('dash-num').textContent     = res.ticket.num;
      document.getElementById('dash-name').textContent    = res.ticket.user_name || '—';
      showAlert('cashier-alert', `${t('msg_called')} → #${res.ticket.num}`, 'success');
    } else {
      showAlert('cashier-alert', t('no_queue'), 'info');
    }
    loadCashier();
    if (currentPage === 'dashboard') loadDashboard();
  } catch (err) { showAlert('cashier-alert', err.message, 'error'); }
}

async function markDone() {
  try { await Tickets.done(); showAlert('cashier-alert', t('msg_done'), 'success'); loadCashier(); }
  catch (err) { showAlert('cashier-alert', err.message, 'error'); }
}

async function skipTicket() {
  try { await Tickets.skip(); showAlert('cashier-alert', t('msg_skip'), 'info'); loadCashier(); }
  catch (err) { showAlert('cashier-alert', err.message, 'error'); }
}

// ── Utilizadores ─────────────────────────────────────────────
async function loadUsers() {
  try {
    const users = await Users.list();
    document.getElementById('users-tbody').innerHTML = users.map(u => `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td><span class="badge badge-normal">${t('role_' + u.role)}</span></td>
        <td class="mono">${u.tickets_today || 0}</td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="showUserModal(${JSON.stringify(u).replace(/"/g,'&quot;')})">
            <i class="ti ti-eye"></i>
          </button>
        </td>
      </tr>`).join('');
  } catch (err) { console.error(err); }
}

function showUserModal(u) {
  document.getElementById('modal-title').textContent = u.name;
  document.getElementById('modal-body').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:.75rem">
      <div style="display:flex;justify-content:space-between"><span class="color-muted">Email</span><span>${u.email}</span></div>
      <div style="display:flex;justify-content:space-between"><span class="color-muted">Papel</span><span class="badge badge-normal">${t('role_' + u.role)}</span></div>
      <div style="display:flex;justify-content:space-between"><span class="color-muted">Senhas hoje</span><span class="mono color-accent" style="font-weight:700">${u.tickets_today || 0}</span></div>
      <div style="display:flex;justify-content:space-between"><span class="color-muted">Registado em</span><span class="text-sm">${new Date(u.created_at).toLocaleDateString()}</span></div>
    </div>`;
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

// ── Relatórios ────────────────────────────────────────────────
async function loadReports() {
  try {
    const r = await Reports.summary();
    document.getElementById('rep-total').textContent    = r.total;
    document.getElementById('rep-done').textContent     = r.done;
    document.getElementById('rep-waiting').textContent  = r.waiting;
    document.getElementById('rep-priority').textContent = r.priority;

    document.getElementById('report-table').innerHTML = r.tickets.length === 0
      ? `<div class="empty-state"><i class="ti ti-inbox"></i>${t('no_queue')}</div>`
      : `<table><thead><tr>
          <th>#</th><th>Nome</th><th>Pedido</th><th>Tipo</th><th>Status</th><th>Hora</th>
        </tr></thead><tbody>
          ${r.tickets.map(tk => `
            <tr>
              <td class="mono" style="font-weight:700">${tk.num}</td>
              <td>${tk.user_name || '—'}</td>
              <td>${tk.item}</td>
              <td><span class="badge ${badgeClass(tk.type)}">${t(tk.type)}</span></td>
              <td><span class="badge ${statusClass(tk.status)}">${statusLabel(tk.status)}</span></td>
              <td class="mono text-xs">${new Date(tk.created_at).toLocaleTimeString()}</td>
            </tr>`).join('')}
        </tbody></table>`;
  } catch (err) { console.error(err); }
}

function exportCSV() {
  showAlert('export-alert', t('msg_csv'), 'info');
  window.open(Reports.csvUrl(), '_blank');
}
