<?php
/*
 * One-time installer. Open: /api/setup.php?token=<setup_token from config.php>
 * - Creates all tables from schema.sql (safe to re-run).
 * - Creates the first admin account when you submit the form.
 * DELETE this file from the server after setup (or keep it locked by the token).
 */
declare(strict_types=1);
require __DIR__ . '/_lib/bootstrap.php';

$token = (string)config('setup_token', '');
$given = (string)($_REQUEST['token'] ?? '');
if ($token === '' || str_starts_with($token, 'CHANGE_ME') || !hash_equals($token, $given)) {
    http_response_code(403);
    exit('Forbidden. Set setup_token in api/config.php and open this page with ?token=...');
}

$messages = [];
$pdo = db();
$sql = file_get_contents(__DIR__ . '/schema.sql');
foreach (preg_split('/;\s*\n/', (string)$sql) as $stmt) {
    $stmt = trim(preg_replace('/^--.*$/m', '', $stmt));
    if ($stmt !== '') {
        $pdo->exec($stmt);
    }
}
$messages[] = 'Tables ready.';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = strtolower(trim((string)($_POST['email'] ?? '')));
    $pw = (string)($_POST['password'] ?? '');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($pw) < 8) {
        $messages[] = 'Need a valid email and a password of 8+ characters.';
    } else {
        $existing = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $existing->execute([$email]);
        $userId = $existing->fetchColumn();
        if (!$userId) {
            $userId = uuid();
            $pdo->prepare('INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)')
                ->execute([$userId, $email, password_hash($pw, PASSWORD_DEFAULT)]);
        }
        $pdo->prepare("INSERT IGNORE INTO user_roles (id, user_id, role) VALUES (?, ?, 'admin')")
            ->execute([uuid(), $userId]);
        $messages[] = "Admin ready: $email. Now delete api/setup.php from the server.";
    }
}
?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Captain Group setup</title>
<style>body{font-family:system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 16px}input{width:100%;padding:8px;margin:6px 0 14px}button{padding:10px 18px}</style>
</head><body>
<h2>Captain Group — setup</h2>
<?php foreach ($messages as $m): ?><p><?= htmlspecialchars($m) ?></p><?php endforeach; ?>
<form method="post">
  <input type="hidden" name="token" value="<?= htmlspecialchars($token) ?>">
  <label>Admin email<input type="email" name="email" required></label>
  <label>Admin password (8+ characters)<input type="password" name="password" minlength="8" required></label>
  <button type="submit">Create / update admin</button>
</form>
</body></html>
