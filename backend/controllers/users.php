<?php
// ============================================================
//  Fila do Refeitorio — Utilizadores
//  backend/controllers/users.php
// ============================================================

require_once __DIR__ . '/../config/helpers.php';
setCors();

$action = $_GET['action'] ?? '';

match($action) {
    'list'    => listUsers(),
    'profile' => profile(),
    default   => respondError('Acao invalida.', 404),
};

function listUsers(): void {
    $user = requireAuth();
    requireRole($user, ['admin']);

    $stmt = getDB()->query(
        "SELECT u.id, u.name, u.email, u.role, u.created_at,
                COUNT(t.id) as tickets_today
         FROM users u
         LEFT JOIN tickets t ON t.user_id = u.id AND DATE(t.created_at) = CURDATE()
         GROUP BY u.id ORDER BY u.name"
    );
    respond($stmt->fetchAll());
}

function profile(): void {
    $user = requireAuth();
    $stmt = getDB()->prepare(
        "SELECT id, name, email, role, created_at FROM users WHERE id = ?"
    );
    $stmt->execute([$user['id']]);
    respond($stmt->fetch());
}
