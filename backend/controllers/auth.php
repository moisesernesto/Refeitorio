<?php
// ============================================================
//  Fila do Refeitorio — Autenticação
//  backend/controllers/auth.php
// ============================================================

require_once __DIR__ . '/../config/helpers.php';
setCors();

$action = $_GET['action'] ?? '';

match($action) {
    'login'    => login(),
    'register' => register(),
    'logout'   => logout(),
    'recover'  => recover(),
    default    => respondError('Acao invalida.', 404),
};

function login(): void {
    $b     = getBody();
    $email = trim($b['email'] ?? '');
    $pass  = $b['password'] ?? '';
    if (!$email || !$pass) respondError('Email e senha sao obrigatorios.');

    $stmt = getDB()->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($pass, $user['password']))
        respondError('Email ou senha incorretos.', 401);

    $token   = bin2hex(random_bytes(32));
    $expires = date('Y-m-d H:i:s', strtotime('+8 hours'));
    getDB()->prepare("INSERT INTO sessions (user_id, token, expires_at) VALUES (?,?,?)")
           ->execute([$user['id'], $token, $expires]);

    unset($user['password']);
    respond(['token' => $token, 'user' => $user]);
}

function register(): void {
    $b     = getBody();
    $name  = trim($b['name'] ?? '');
    $email = trim($b['email'] ?? '');
    $pass  = $b['password'] ?? '';
    $role  = in_array($b['role'] ?? '', ['student','staff','cashier']) ? $b['role'] : 'student';

    if (!$name || !$email || !$pass) respondError('Preencha todos os campos.');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respondError('Email invalido.');

    $chk = getDB()->prepare("SELECT id FROM users WHERE email = ?");
    $chk->execute([$email]);
    if ($chk->fetch()) respondError('Email ja registado.');

    $hash = password_hash($pass, PASSWORD_BCRYPT);
    getDB()->prepare("INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)")
           ->execute([$name, $email, $hash, $role]);
    $uid = getDB()->lastInsertId();

    $token   = bin2hex(random_bytes(32));
    $expires = date('Y-m-d H:i:s', strtotime('+8 hours'));
    getDB()->prepare("INSERT INTO sessions (user_id, token, expires_at) VALUES (?,?,?)")
           ->execute([$uid, $token, $expires]);

    respond(['token' => $token, 'user' => ['id'=>$uid,'name'=>$name,'email'=>$email,'role'=>$role]], 201);
}

function logout(): void {
    $h     = getallheaders();
    $token = str_replace('Bearer ', '', $h['Authorization'] ?? $h['authorization'] ?? '');
    if ($token) getDB()->prepare("DELETE FROM sessions WHERE token = ?")->execute([$token]);
    respond(['message' => 'Sessao terminada.']);
}

function recover(): void {
    $b = getBody();
    if (empty($b['email'])) respondError('Email e obrigatorio.');
    // Em producao: enviar email real
    respond(['message' => 'Se o email existir, recebera instrucoes em breve.']);
}
