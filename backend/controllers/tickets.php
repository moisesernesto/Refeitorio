<?php
// ============================================================
//  Fila do Refeitorio — Senhas / Tickets
//  backend/controllers/tickets.php
// ============================================================

require_once __DIR__ . '/../config/helpers.php';
setCors();

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

match($action) {
    'list'      => listTickets(),
    'create'    => createTicket(),
    'call_next' => callNext(),
    'done'      => markDone(),
    'skip'      => skipTicket(),
    'stats'     => stats(),
    default     => respondError('Acao invalida.', 404),
};

// ── Listar todas as senhas ───────────────────────────────────
function listTickets(): void {
    $user   = requireAuth();
    $status = $_GET['status'] ?? 'all';
    $type   = $_GET['type']   ?? 'all';

    $sql    = "SELECT t.*, u.name as user_name, u.role as user_role
               FROM tickets t JOIN users u ON u.id = t.user_id
               WHERE DATE(t.created_at) = CURDATE()";
    $params = [];

    if ($status !== 'all') { $sql .= " AND t.status = ?"; $params[] = $status; }
    if ($type   !== 'all') { $sql .= " AND t.type = ?";   $params[] = $type; }
    $sql .= " ORDER BY
                CASE t.type WHEN 'priority' THEN 1 WHEN 'special' THEN 2 ELSE 3 END,
                t.id ASC";

    $stmt = getDB()->prepare($sql);
    $stmt->execute($params);
    respond($stmt->fetchAll());
}

// ── Criar nova senha ─────────────────────────────────────────
function createTicket(): void {
    $user = requireAuth();
    $b    = getBody();
    $type = in_array($b['type'] ?? '', ['normal','priority','special']) ? $b['type'] : 'normal';
    $item = trim($b['item'] ?? '');
    if (!$item) respondError('Escolha um item do menu.');

    // Apenas staff/admin podem pedir senha especial
    if ($type === 'special' && !in_array($user['role'], ['staff','cashier','admin']))
        $type = 'normal';

    $num = nextTicketNum();
    getDB()->prepare(
        "INSERT INTO tickets (num, user_id, type, item) VALUES (?,?,?,?)"
    )->execute([$num, $user['id'], $type, $item]);

    $id = getDB()->lastInsertId();
    $stmt = getDB()->prepare("SELECT t.*, u.name as user_name FROM tickets t JOIN users u ON u.id=t.user_id WHERE t.id=?");
    $stmt->execute([$id]);
    respond($stmt->fetch(), 201);
}

// ── Chamar próximo ───────────────────────────────────────────
function callNext(): void {
    $user = requireAuth();
    requireRole($user, ['cashier','admin']);

    $db = getDB();
    // Marcar o actual como done se estava 'called'
    $db->exec("UPDATE tickets SET status='done', done_at=NOW()
               WHERE status='called' AND DATE(created_at)=CURDATE()");

    // Buscar próximo: prioridade → especial → normal
    $stmt = $db->query(
        "SELECT * FROM tickets
         WHERE status='waiting' AND DATE(created_at)=CURDATE()
         ORDER BY CASE type WHEN 'priority' THEN 1 WHEN 'special' THEN 2 ELSE 3 END, id ASC
         LIMIT 1"
    );
    $next = $stmt->fetch();
    if (!$next) respond(['message' => 'Fila vazia.', 'ticket' => null]);

    $db->prepare("UPDATE tickets SET status='called', called_at=NOW() WHERE id=?")
       ->execute([$next['id']]);
    $next['status'] = 'called';

    // Buscar nome do utilizador
    $u = $db->prepare("SELECT name FROM users WHERE id=?");
    $u->execute([$next['user_id']]);
    $next['user_name'] = $u->fetchColumn();

    respond(['message' => 'Proximo chamado.', 'ticket' => $next]);
}

// ── Concluir atendimento ─────────────────────────────────────
function markDone(): void {
    $user = requireAuth();
    requireRole($user, ['cashier','admin']);
    getDB()->exec("UPDATE tickets SET status='done', done_at=NOW()
                   WHERE status='called' AND DATE(created_at)=CURDATE()");
    respond(['message' => 'Atendimento concluido.']);
}

// ── Saltar senha ─────────────────────────────────────────────
function skipTicket(): void {
    $user = requireAuth();
    requireRole($user, ['cashier','admin']);
    getDB()->exec("UPDATE tickets SET status='skipped'
                   WHERE status='called' AND DATE(created_at)=CURDATE()");
    respond(['message' => 'Senha saltada.']);
}

// ── Estatísticas do dia ──────────────────────────────────────
function stats(): void {
    requireAuth();
    $db  = getDB();
    $day = "DATE(created_at)=CURDATE()";

    $total    = $db->query("SELECT COUNT(*) FROM tickets WHERE $day")->fetchColumn();
    $waiting  = $db->query("SELECT COUNT(*) FROM tickets WHERE status='waiting' AND $day")->fetchColumn();
    $done     = $db->query("SELECT COUNT(*) FROM tickets WHERE status='done' AND $day")->fetchColumn();
    $priority = $db->query("SELECT COUNT(*) FROM tickets WHERE type='priority' AND $day")->fetchColumn();

    $called = $db->query(
        "SELECT t.num, t.item, t.type, u.name as user_name
         FROM tickets t JOIN users u ON u.id=t.user_id
         WHERE t.status='called' AND $day LIMIT 1"
    )->fetch();

    respond([
        'total'    => (int)$total,
        'waiting'  => (int)$waiting,
        'done'     => (int)$done,
        'priority' => (int)$priority,
        'calling'  => $called ?: null,
    ]);
}
