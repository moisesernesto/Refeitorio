<?php
// ============================================================
//  Fila do Refeitorio — Funções Auxiliares
//  backend/config/helpers.php
// ============================================================

require_once __DIR__ . '/database.php';

function setCors(): void {
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
}

function respond(mixed $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function respondError(string $msg, int $code = 400): void {
    respond(['error' => $msg], $code);
}

function getBody(): array {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}

function requireAuth(): array {
    $headers = getallheaders();
    $auth    = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    $token   = str_replace('Bearer ', '', $auth);
    if (!$token) respondError('Token em falta.', 401);

    $stmt = getDB()->prepare(
        "SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.token = ? AND s.expires_at > NOW()"
    );
    $stmt->execute([$token]);
    $user = $stmt->fetch();
    if (!$user) respondError('Sessao invalida ou expirada.', 401);
    unset($user['password']);
    return $user;
}

function requireRole(array $user, array $roles): void {
    if (!in_array($user['role'], $roles)) respondError('Sem permissao.', 403);
}

function nextTicketNum(): string {
    $db    = getDB();
    $today = date('Y-m-d');
    $db->prepare("INSERT IGNORE INTO queue_counters (date_ref, last_num) VALUES (?, 0)")->execute([$today]);
    $db->prepare("UPDATE queue_counters SET last_num = last_num + 1 WHERE date_ref = ?")->execute([$today]);
    $row = $db->prepare("SELECT last_num FROM queue_counters WHERE date_ref = ?");
    $row->execute([$today]);
    return str_pad($row->fetchColumn(), 3, '0', STR_PAD_LEFT);
}
