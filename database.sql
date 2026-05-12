

CREATE DATABASE IF NOT EXISTS fila_do_dry CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fila_do_dry;

CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(120) NOT NULL,
    email      VARCHAR(120) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       ENUM('student','staff','cashier','admin') NOT NULL DEFAULT 'student',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tickets (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    num        VARCHAR(10)  NOT NULL,
    user_id    INT NOT NULL,
    type       ENUM('normal','priority','special') NOT NULL DEFAULT 'normal',
    item       VARCHAR(120) NOT NULL,
    status     ENUM('waiting','called','done','skipped') NOT NULL DEFAULT 'waiting',
    called_at  DATETIME DEFAULT NULL,
    done_at    DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    token      VARCHAR(64) NOT NULL UNIQUE,
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS queue_counters (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    date_ref DATE NOT NULL UNIQUE,
    last_num INT NOT NULL DEFAULT 0
);

-- Utilizadores demo — as passwords são geradas pelo ficheiro backend/gerar_passwords.php
-- Corre esse ficheiro primeiro para gerar os hashes correctos
