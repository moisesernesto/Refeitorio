<?php
// ============================================================
//  Fila do Refeitorio — Relatórios e Exportação
//  backend/controllers/reports.php
// ============================================================

require_once __DIR__ . '/../config/helpers.php';
setCors();

$action = $_GET['action'] ?? '';

match($action) {
    'summary' => summary(),
    'csv'     => exportCsv(),
    default   => respondError('Acao invalida.', 404),
};

function summary(): void {
    $user = requireAuth();
    requireRole($user, ['cashier','admin']);

    $db   = getDB();
    $date = $_GET['date'] ?? date('Y-m-d');

    $tickets = $db->prepare(
        "SELECT t.*, u.name as user_name, u.role as user_role
         FROM tickets t JOIN users u ON u.id = t.user_id
         WHERE DATE(t.created_at) = ?
         ORDER BY t.id ASC"
    );
    $tickets->execute([$date]);
    $rows = $tickets->fetchAll();

    $total    = count($rows);
    $done     = count(array_filter($rows, fn($r) => $r['status'] === 'done'));
    $waiting  = count(array_filter($rows, fn($r) => $r['status'] === 'waiting'));
    $priority = count(array_filter($rows, fn($r) => $r['type']   === 'priority'));

    respond([
        'date'     => $date,
        'total'    => $total,
        'done'     => $done,
        'waiting'  => $waiting,
        'priority' => $priority,
        'tickets'  => $rows,
    ]);
}

function exportCsv(): void {
    $user = requireAuth();
    requireRole($user, ['cashier','admin']);

    $date = $_GET['date'] ?? date('Y-m-d');
    $stmt = getDB()->prepare(
        "SELECT t.num, u.name, t.item, t.type, t.status, t.created_at, t.called_at, t.done_at
         FROM tickets t JOIN users u ON u.id = t.user_id
         WHERE DATE(t.created_at) = ?
         ORDER BY t.id ASC"
    );
    $stmt->execute([$date]);
    $rows = $stmt->fetchAll();

    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="fila_do_dry' . $date . '.csv"');
    header('Access-Control-Allow-Origin: *');

    $out = fopen('php://output', 'w');
    fprintf($out, chr(0xEF).chr(0xBB).chr(0xBF)); // BOM UTF-8
    fputcsv($out, ['Numero','Nome','Pedido','Tipo','Status','Criado em','Chamado em','Concluido em'], ';');
    foreach ($rows as $r) {
        fputcsv($out, [
            $r['num'], $r['name'], $r['item'], $r['type'],
            $r['status'], $r['created_at'], $r['called_at'] ?? '-', $r['done_at'] ?? '-'
        ], ';');
    }
    fclose($out);
    exit;
}
