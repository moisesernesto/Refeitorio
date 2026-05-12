
// ============================================================
//  Fila do Refeitorio — Serviço de API
//  frontend/js/api.js
// ============================================================

const API_BASE = '../backend/controllers';

async function apiFetch(controller, action, method = 'GET', body = null) {
    const url = `${API_BASE}/${controller}.php?action=${action}`;
    const token = localStorage.getItem('fdr_token');
    const opts = {
        method,
        headers: { 'Content-Type': 'application/json' },
    };
    if (token) opts.headers['Authorization'] = `Bearer ${token}`;
    if (body)  opts.body = JSON.stringify(body);

    try {
        const res  = await fetch(url, opts);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Erro desconhecido');
        return data;
    } catch (err) {
        throw err;
    }
}

// ── Auth ────────────────────────────────────────────────────
const Auth = {
    login:    (email, password) => apiFetch('auth', 'login',    'POST', { email, password }),
    register: (name, email, password, role) => apiFetch('auth', 'register', 'POST', { name, email, password, role }),
    logout:   () => apiFetch('auth', 'logout', 'POST'),
    recover:  (email) => apiFetch('auth', 'recover', 'POST', { email }),
};

// ── Tickets ─────────────────────────────────────────────────
const Tickets = {
    list:     (status = 'all', type = 'all') => apiFetch('tickets', `list&status=${status}&type=${type}`),
    create:   (type, item)  => apiFetch('tickets', 'create',    'POST', { type, item }),
    callNext: ()            => apiFetch('tickets', 'call_next', 'POST'),
    done:     ()            => apiFetch('tickets', 'done',      'POST'),
    skip:     ()            => apiFetch('tickets', 'skip',      'POST'),
    stats:    ()            => apiFetch('tickets', 'stats'),
};

// ── Utilizadores ─────────────────────────────────────────────
const Users = {
    list:    () => apiFetch('users', 'list'),
    profile: () => apiFetch('users', 'profile'),
};

// ── Relatórios ───────────────────────────────────────────────
const Reports = {
    summary: (date = '') => apiFetch('reports', `summary${date ? '&date=' + date : ''}`),
    csvUrl:  (date = '') => {
        const token = localStorage.getItem('fdr_token');
        const d = date || new Date().toISOString().slice(0, 10);
        return `${API_BASE}/reports.php?action=csv&date=${d}&token=${token}`;
    },
};
