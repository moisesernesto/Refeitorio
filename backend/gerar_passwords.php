<?php
// ============================================================
//  Fila do Refeitorio — Gerador de Utilizadores Demo
//  Abre este ficheiro no browser: localhost/refeitorio/backend/gerar_passwords.php
//  Só precisas de correr UMA vez depois de criar a base de dados
// ============================================================

require_once __DIR__ . '/config/database.php';

$users = [
    ['Admin',           'admin@.ao',     'admin123', 'admin'],
    ['Operador Caixa',      'caixa@.ao',     'caixa123', 'cashier'],
    ['Moisés Ernesto', 'ernesto@.ao', '123456',   'student'],
];

$db = getDB();
$inserted = 0;

foreach ($users as [$name, $email, $pass, $role]) {
    $hash = password_hash($pass, PASSWORD_BCRYPT);
    $stmt = $db->prepare("INSERT IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, $email, $hash, $role]);
    if ($stmt->rowCount() > 0) $inserted++;
}

echo "<h2>Fila do Refeitorio — Setup concluido!</h2>";
echo "<p>$inserted utilizador(es) criado(s).</p>";
echo "<ul>
    <li>admin@.ao / admin123 (Admin)</li>
    <li>caixa@.ao / caixa123 (Operador de Caixa)</li>
    <li>ernesto@.ao / 123456 (Estudante)</li>
</ul>";
echo "<p><a href='../frontend/index.html'>Ir para o site &rarr;</a></p>";
echo "<p style='color:red'><strong>Apaga este ficheiro depois de usar!</strong></p>";
