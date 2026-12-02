<?php
declare(strict_types=1);

function auth_login(): void
{
    require_csrf_header();
    $in = body_json();
    $email = strtolower(trim((string)($in['email'] ?? '')));
    $password = (string)($in['password'] ?? '');
    if ($email === '' || $password === '') {
        fail('Email and password required');
    }
    $stmt = db()->prepare('SELECT id, email, password_hash FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($password, $user['password_hash'])) {
        usleep(400000); // slow down password guessing
        fail('Invalid email or password', 401);
    }
    start_session();
    session_regenerate_id(true);
    $_SESSION['user'] = ['id' => $user['id'], 'email' => $user['email']];
    json_out(['user' => $_SESSION['user'], 'isAdmin' => is_admin()]);
}

function auth_me(): void
{
    $u = current_user();
    json_out(['user' => $u, 'isAdmin' => is_admin()]);
}

function auth_logout(): void
{
    require_csrf_header();
    start_session();
    $_SESSION = [];
    session_destroy();
    json_out(['ok' => true]);
}

function auth_password(): void
{
    require_csrf_header();
    $u = current_user();
    if (!$u) {
        fail('Login required', 401);
    }
    $pw = (string)(body_json()['password'] ?? '');
    if (strlen($pw) < 8) {
        fail('Password must be at least 8 characters');
    }
    $stmt = db()->prepare('UPDATE users SET password_hash = ? WHERE id = ?');
    $stmt->execute([password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
    json_out(['ok' => true]);
}
