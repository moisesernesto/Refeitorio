<?php
// ============================================================
//  Fila do Refeitorio — Ligação à Base de Dados
//  backend/config/database.php
// ============================================================

define('DB_HOST', 'localhost');
define('DB_NAME', 'fila_do_dry');
define('DB_USER', 'root');   // utilizador padrão do XAMPP
define('DB_PASS', '');       // senha padrão do XAMPP (vazia)

function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            header('Content-Type: application/json');
            echo json_encode(['error' => 'Erro de ligacao a base de dados: ' . $e->getMessage()]);
            exit;
        }
    }
    return $pdo;
}
