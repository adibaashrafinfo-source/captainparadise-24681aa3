<?php
declare(strict_types=1);
require __DIR__ . '/_lib/bootstrap.php';
require __DIR__ . '/_lib/query.php';
require __DIR__ . '/_lib/auth.php';
require __DIR__ . '/_lib/orders.php';
require __DIR__ . '/_lib/upload.php';

$route = (string)($_GET['r'] ?? '');

try {
    switch ($route) {
        case 'health':
            json_out(['ok' => true]);

        case 'query':
            require_csrf_header();
            $result = run_query(body_json());
            if (isset($result['error'])) fail((string)$result['error'], 404);
            json_out(['data' => $result['data'] ?? null]);

        case 'auth/login':   auth_login();    break;
        case 'auth/logout':  auth_logout();   break;
        case 'auth/me':      auth_me();       break;
        case 'auth/password': auth_password(); break;

        case 'upload':       handle_upload(); break;

        case 'create-order':
        case 'orders/create':
            create_order();
            break;

        default:
            fail('Not found', 404);
    }
} catch (Throwable $e) {
    error_log('[api] ' . $e->getMessage());
    fail('Server error', 500);
}
