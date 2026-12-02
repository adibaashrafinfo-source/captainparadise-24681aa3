<?php
declare(strict_types=1);

/**
 * Public checkout. Prices are looked up on the server from agro_products; browser prices are ignored.
 * Replaces the former Supabase edge function "create-order".
 */
function create_order(): void
{
    require_csrf_header();
    $in = body_json();

    $str = fn($k, $max) => substr(trim((string)($in[$k] ?? '')), 0, $max);
    $customerName = $str('customerName', 100);
    $email = $str('email', 255);
    $phone = $str('phone', 20);
    $alternatePhone = $str('alternatePhone', 20);
    $delivery = (string)($in['delivery'] ?? '');
    $payment = (string)($in['payment'] ?? '');
    $addressLine = $str('addressLine', 255);
    $area = $str('area', 120);
    $city = $str('city', 120);
    $postalCode = $str('postalCode', 20);
    $notes = $str('notes', 500);
    $items = is_array($in['items'] ?? null) ? $in['items'] : [];

    if (mb_strlen($customerName) < 2) fail('Name is required');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Valid email is required');
    if (mb_strlen($phone) < 7) fail('Phone is required');
    if (!in_array($delivery, ['pickup', 'delivery'], true)) fail('Invalid delivery option');
    if (!in_array($payment, ['bkash', 'nagad', 'cod'], true)) fail('Invalid payment method');
    if ($delivery === 'delivery' && ($addressLine === '' || $city === '')) {
        fail($addressLine === '' ? 'Delivery address is required' : 'City or district is required');
    }
    if ($items === [] || count($items) > 50) fail('Cart is empty');

    $pdo = db();
    $lookup = $pdo->prepare('SELECT id, name, price, status FROM agro_products WHERE id = ? LIMIT 1');
    $lines = [];
    foreach ($items as $item) {
        $pid = (string)($item['product_id'] ?? '');
        $qty = (int)($item['quantity'] ?? 0);
        if (!preg_match('/^[0-9a-f-]{36}$/i', $pid) || $qty < 1 || $qty > 100) fail('Invalid cart item');
        $lookup->execute([$pid]);
        $p = $lookup->fetch();
        if (!$p || (float)$p['price'] <= 0) fail('A product in your cart is no longer available');
        if (in_array($p['status'], ['reserved', 'sold'], true)) fail($p['name'] . ' is not available');
        $lines[] = ['product_id' => $p['id'], 'product_name' => $p['name'], 'price' => (float)$p['price'], 'quantity' => $qty];
    }

    $total = array_sum(array_map(fn($l) => $l['price'] * $l['quantity'], $lines));
    $formattedAddress = implode(', ', array_filter([$addressLine, $area, $city, $postalCode], fn($v) => $v !== ''));
    $addressNotes = implode(' | ', array_filter([
        "Email: $email",
        $alternatePhone !== '' ? "Alt Phone: $alternatePhone" : null,
        $formattedAddress !== '' ? "Address: $formattedAddress" : ($delivery === 'pickup' ? 'Pickup order' : null),
        $notes !== '' ? "Notes: $notes" : null,
    ]));

    $orderId = uuid();
    $pdo->beginTransaction();
    try {
        $pdo->prepare('INSERT INTO orders (id, customer_name, phone, address, delivery_option, payment_method, total_price, status) VALUES (?,?,?,?,?,?,?,?)')
            ->execute([$orderId, $customerName, $phone, $addressNotes ?: null, $delivery, $payment, $total, 'pending']);
        $ins = $pdo->prepare('INSERT INTO order_items (id, order_id, product_id, product_name, price, quantity) VALUES (?,?,?,?,?,?)');
        foreach ($lines as $l) {
            $ins->execute([uuid(), $orderId, $l['product_id'], $l['product_name'], $l['price'], $l['quantity']]);
        }
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        fail('Could not create order', 500);
    }

    json_out(['success' => true, 'order' => [
        'id' => $orderId,
        'customer_name' => $customerName,
        'email' => $email,
        'phone' => $phone,
        'address' => $addressNotes ?: null,
        'delivery_option' => $delivery,
        'payment_method' => $payment,
        'total_price' => $total,
        'status' => 'pending',
        'created_at' => date('c'),
        'order_items' => array_map(fn($l, $i) => [
            'id' => $orderId . '-' . ($i + 1),
            'product_name' => $l['product_name'],
            'price' => $l['price'],
            'quantity' => $l['quantity'],
        ], $lines, array_keys($lines)),
    ]]);
}
