// ============================================================
//  Fila do Refeitorio — Traduções (PT / EN)
//  frontend/js/i18n.js
// ============================================================

const TRANSLATIONS = {
  pt: {
    // Auth
    site_name: 'Fila do Refeitorio',
    site_sub: 'Sistema de Atendimento de Fila',
    login: 'Login', register: 'Registar', recover: 'Recuperar',
    email: 'Email', password: 'Senha', enter: 'Entrar',
    fullname: 'Nome Completo', role_label: 'Tipo de Conta',
    send: 'Enviar', back_login: 'Voltar ao Login',
    forgot: 'Esqueceu a senha?',
    recover_desc: 'Insira o seu email e enviaremos as instruções de recuperação.',
    // Nav
    nav_main: 'Principal', nav_admin: 'Administração',
    nav_dashboard: 'Painel', nav_queue: 'Fila de Espera',
    nav_ticket: 'Obter Senha', nav_users: 'Utilizadores',
    nav_reports: 'Relatórios', nav_manage: 'Gerir Fila',
    // Stats
    stat_waiting: 'Aguardando', stat_served: 'Atendidos Hoje',
    stat_avg: 'Tempo Médio', stat_priority: 'Prioritários',
    // Queue
    current_calling: 'A chamar agora', ticket_number: 'Número',
    call_next: 'Chamar Próximo', hourly_flow: 'Fluxo por Hora',
    recent_queue: 'Fila Recente', all_tickets: 'Todas as Senhas',
    waiting: 'Aguardando', called: 'Chamada', done: 'Atendida',
    skipped: 'Saltada', all_status: 'Todos os Estados',
    normal: 'Normal', priority: 'Prioritário', special: 'Especial',
    all_types: 'Todos os Tipos',
    // Ticket
    choose_order: 'Escolher Pedido', meal_choice: 'Escolha o seu pedido',
    ticket_type: 'Tipo de Atendimento', get_ticket: 'Obter Senha',
    my_ticket: 'A minha senha', queue_status: 'Estado da Fila',
    currently_waiting: 'Aguardando agora', avg_wait: 'Tempo estimado',
    menu_today: 'Menu do Dia',
    pos_text: 'ª posição na fila · Tempo estimado: ~',
    pos_min: ' min',
    // Cashier
    mark_done: 'Concluir', skip: 'Saltar', manage: 'Gerir Fila',
    // Roles
    role_student: 'Estudante', role_staff: 'Funcionário',
    role_cashier: 'Operador de Caixa', role_admin: 'Administrador',
    // Reports
    reports: 'Relatórios', total_tickets: 'Total de Senhas',
    served: 'Atendidas', pending: 'Pendentes',
    export_csv: 'Exportar CSV',
    // Misc
    refresh: 'Atualizar', close: 'Fechar',
    no_queue: 'A fila está vazia.',
    loading: 'A carregar...', error: 'Erro',
    actions: 'Ações', tickets_today: 'Senhas Hoje',
    // Messages
    msg_ticket_ok: 'Senha obtida com sucesso!',
    msg_called: 'Próximo chamado!',
    msg_done: 'Atendimento concluído.',
    msg_skip: 'Senha saltada.',
    msg_csv: 'A descarregar CSV...',
    msg_recover: 'Se o email existir, receberá as instruções em breve.',
    err_select_item: 'Por favor escolha um item do menu.',
    err_login: 'Email ou senha incorretos.',
    err_fields: 'Preencha todos os campos.',
  },
  en: {
    site_name: 'Fila do Refeitorio',
    site_sub: 'Queue Management System',
    login: 'Login', register: 'Register', recover: 'Recover',
    email: 'Email', password: 'Password', enter: 'Enter',
    fullname: 'Full Name', role_label: 'Account Type',
    send: 'Send', back_login: 'Back to Login',
    forgot: 'Forgot password?',
    recover_desc: 'Enter your email and we will send recovery instructions.',
    nav_main: 'Main', nav_admin: 'Administration',
    nav_dashboard: 'Dashboard', nav_queue: 'Queue',
    nav_ticket: 'Get Ticket', nav_users: 'Users',
    nav_reports: 'Reports', nav_manage: 'Manage Queue',
    stat_waiting: 'Waiting', stat_served: 'Served Today',
    stat_avg: 'Avg Time', stat_priority: 'Priority',
    current_calling: 'Now calling', ticket_number: 'Number',
    call_next: 'Call Next', hourly_flow: 'Hourly Flow',
    recent_queue: 'Recent Queue', all_tickets: 'All Tickets',
    waiting: 'Waiting', called: 'Called', done: 'Done',
    skipped: 'Skipped', all_status: 'All Statuses',
    normal: 'Normal', priority: 'Priority', special: 'Special',
    all_types: 'All Types',
    choose_order: 'Choose Order', meal_choice: 'Choose your item',
    ticket_type: 'Service Type', get_ticket: 'Get Ticket',
    my_ticket: 'My ticket', queue_status: 'Queue Status',
    currently_waiting: 'Currently waiting', avg_wait: 'Estimated wait',
    menu_today: "Today's Menu",
    pos_text: 'th in queue · Estimated: ~',
    pos_min: ' min',
    mark_done: 'Mark Done', skip: 'Skip', manage: 'Manage Queue',
    role_student: 'Student', role_staff: 'Staff',
    role_cashier: 'Cashier', role_admin: 'Administrator',
    reports: 'Reports', total_tickets: 'Total Tickets',
    served: 'Served', pending: 'Pending',
    export_csv: 'Export CSV',
    refresh: 'Refresh', close: 'Close',
    no_queue: 'Queue is empty.',
    loading: 'Loading...', error: 'Error',
    actions: 'Actions', tickets_today: 'Tickets Today',
    msg_ticket_ok: 'Ticket obtained successfully!',
    msg_called: 'Next person called!',
    msg_done: 'Service completed.',
    msg_skip: 'Ticket skipped.',
    msg_csv: 'Downloading CSV...',
    msg_recover: 'If the email exists, you will receive instructions shortly.',
    err_select_item: 'Please choose an item from the menu.',
    err_login: 'Incorrect email or password.',
    err_fields: 'Please fill all fields.',
  }
};

let currentLang = localStorage.getItem('fdr_lang') || 'pt';

function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['pt'][key] || key;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('fdr_lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    el.textContent = t(k);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  document.querySelectorAll('.lang-select').forEach(el => el.value = lang);
}
