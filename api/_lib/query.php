<?php
declare(strict_types=1);

/*
 * Generic query endpoint used by the React app (src/integrations/api/client.ts).
 * Request JSON: { table, op: select|insert|update|upsert|delete, select, filters[], order[], limit,
 *                 single: single|maybe|null, data, onConflict, returning }
 * Access rules are enforced here, not in the browser.
 */

const PUBLIC_READ = [
    'property_units', 'resort_packages', 'agro_products', 'plots', 'kingdom_attractions',
    'blog_posts', 'job_listings', 'site_content', 'promo_codes', 'orders', 'order_items',
];
const PUBLIC_INSERT = ['bookings', 'contact_inquiries', 'job_applications', 'qurbani_bookings', 'investment_bookings'];
const ADMIN_ONLY = ['profiles', 'user_roles', 'site_content_drafts'];
const NEVER_EXPOSED = ['users']; // password hashes: no access through the query endpoint
// MariaDB reports JSON columns as longtext, so they are listed here explicitly.
const JSON_COLUMNS = ['includes', 'images', 'features', 'content'];
const FILTER_OPS = ['eq' => '=', 'neq' => '<>', 'gt' => '>', 'gte' => '>=', 'lt' => '<', 'lte' => '<='];

function table_columns(string $table): array
{
    static $cache = [];
    if (!isset($cache[$table])) {
        $stmt = db()->prepare('SELECT COLUMN_NAME, DATA_TYPE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?');
        $stmt->execute([$table]);
        $cols = [];
        foreach ($stmt->fetchAll() as $r) {
            $cols[$r['COLUMN_NAME']] = strtolower($r['DATA_TYPE']);
        }
        $cache[$table] = $cols;
    }
    return $cache[$table];
}

function qi(string $name): string
{
    if (!preg_match('/^[a-z_][a-z0-9_]*$/i', $name)) {
        fail("Invalid identifier: $name");
    }
    return '`' . $name . '`';
}

/** Convert a PHP value to what MySQL should store. */
function to_db_value($v, string $dataType)
{
    if ($v === null) {
        return null;
    }
    if (is_bool($v)) {
        return $v ? 1 : 0;
    }
    if (is_array($v) || is_object($v)) {
        return json_encode($v, JSON_UNESCAPED_UNICODE);
    }
    return $v;
}

/** Shape a DB row for the browser: numbers as numbers, JSON columns decoded. */
function from_db_row(array $row, array $cols): array
{
    foreach ($row as $k => $v) {
        if ($v === null || !isset($cols[$k])) {
            continue;
        }
        $t = $cols[$k];
        if ($t === 'json' || ($t === 'longtext' && in_array($k, JSON_COLUMNS, true))) {
            $row[$k] = json_decode((string)$v, true);
        } elseif (in_array($t, ['decimal', 'float', 'double'], true)) {
            $row[$k] = (float)$v;
        } elseif (in_array($t, ['int', 'bigint', 'smallint', 'mediumint'], true)) {
            $row[$k] = (int)$v;
        } elseif ($t === 'tinyint') {
            $row[$k] = (int)$v === 1 ? true : ((int)$v === 0 ? false : (int)$v);
        }
    }
    return $row;
}

function parse_select(string $select, string $table, bool $embedOrderItems): array
{
    $embed = false;
    if (str_contains($select, 'order_items(*)')) {
        if ($table !== 'orders') {
            fail('Embedded select only supported on orders');
        }
        $embed = true;
        $select = str_replace(['order_items(*)', ',,', ', ,'], ['', ',', ','], $select);
    }
    $select = trim(trim($select), ',');
    $cols = array_values(array_filter(array_map('trim', explode(',', $select))));
    if ($cols === [] || $cols === ['*']) {
        return ['*', $embed];
    }
    $known = table_columns($table);
    foreach ($cols as $c) {
        if ($c !== '*' && !isset($known[$c])) {
            fail("Unknown column $c on $table");
        }
    }
    return [implode(', ', array_map('qi', $cols)), $embed];
}

function build_where(array $filters, string $table): array
{
    $known = table_columns($table);
    $sql = [];
    $params = [];
    foreach ($filters as $f) {
        $col = (string)($f['col'] ?? '');
        if (!isset($known[$col])) {
            fail("Unknown column $col on $table");
        }
        $op = (string)($f['op'] ?? 'eq');
        $val = $f['val'] ?? null;
        if ($op === 'in') {
            $list = is_array($val) ? array_values($val) : [];
            if ($list === []) {
                $sql[] = '1 = 0';
                continue;
            }
            $sql[] = qi($col) . ' IN (' . implode(',', array_fill(0, count($list), '?')) . ')';
            array_push($params, ...array_map(fn($v) => to_db_value($v, $known[$col]), $list));
        } elseif (isset(FILTER_OPS[$op])) {
            if ($val === null && $op === 'eq') {
                $sql[] = qi($col) . ' IS NULL';
            } else {
                $sql[] = qi($col) . ' ' . FILTER_OPS[$op] . ' ?';
                $params[] = to_db_value($val, $known[$col]);
            }
        } else {
            fail("Unsupported filter $op");
        }
    }
    return [$sql ? ' WHERE ' . implode(' AND ', $sql) : '', $params];
}

/** Non-admin visitors may read only what the shop/site needs, and only through narrow filters. */
function enforce_public_read(string $table, array &$filters): void
{
    $has = fn(string $col, $val = null) => array_filter($filters, fn($f) => ($f['col'] ?? '') === $col && ($f['op'] ?? 'eq') === 'eq' && ($val === null || (string)($f['val'] ?? '') === (string)$val));
    switch ($table) {
        case 'blog_posts':
            $filters[] = ['col' => 'published', 'op' => 'eq', 'val' => 1];
            break;
        case 'job_listings':
            $filters[] = ['col' => 'status', 'op' => 'eq', 'val' => 'active'];
            break;
        case 'promo_codes':
            if (!$has('code')) fail('Promo lookup needs a code');
            $filters[] = ['col' => 'active', 'op' => 'eq', 'val' => 1];
            break;
        case 'orders':
            if (!$has('id') && !$has('phone')) fail('Order lookup needs an id or phone');
            break;
        case 'order_items':
            if (!$has('order_id')) fail('Order items lookup needs order_id');
            break;
        case 'site_content':
        case 'property_units':
        case 'resort_packages':
        case 'agro_products':
        case 'plots':
        case 'kingdom_attractions':
            break;
    }
}

function run_query(array $req): array
{
    $table = (string)($req['table'] ?? '');
    $op = (string)($req['op'] ?? 'select');
    $filters = is_array($req['filters'] ?? null) ? $req['filters'] : [];
    $admin = is_admin();

    if (in_array($table, NEVER_EXPOSED, true) || !in_array($table, array_merge(PUBLIC_READ, PUBLIC_INSERT, ADMIN_ONLY), true)) {
        fail('Unknown table', 404);
    }

    $pdo = db();
    $cols = table_columns($table);

    if ($op === 'select') {
        if (!$admin) {
            if (!in_array($table, PUBLIC_READ, true)) {
                fail('Admin login required', 401);
            }
            enforce_public_read($table, $filters);
        }
        [$selectSql, $embed] = parse_select((string)($req['select'] ?? '*'), $table, true);
        [$where, $params] = build_where($filters, $table);
        $order = '';
        if (!empty($req['order']) && is_array($req['order'])) {
            $parts = [];
            foreach ($req['order'] as $o) {
                if (!isset($cols[$o['col'] ?? ''])) fail('Unknown order column');
                $parts[] = qi($o['col']) . (($o['asc'] ?? true) ? ' ASC' : ' DESC');
            }
            $order = ' ORDER BY ' . implode(', ', $parts);
        }
        $single = $req['single'] ?? null;
        $limit = '';
        if ($single !== null) {
            $limit = ' LIMIT 1';
        } elseif (isset($req['limit'])) {
            $limit = ' LIMIT ' . max(1, min(1000, (int)$req['limit']));
        }
        $stmt = $pdo->prepare("SELECT $selectSql FROM " . qi($table) . $where . $order . $limit);
        $stmt->execute($params);
        $rows = array_map(fn($r) => from_db_row($r, $cols), $stmt->fetchAll());

        if ($embed) {
            foreach ($rows as &$row) {
                $items = $pdo->prepare('SELECT * FROM `order_items` WHERE order_id = ? ORDER BY created_at ASC');
                $items->execute([$row['id']]);
                $row['order_items'] = array_map(fn($r) => from_db_row($r, table_columns('order_items')), $items->fetchAll());
            }
            unset($row);
        }

        if ($single === 'single') {
            if (count($rows) !== 1) return ['error' => 'Row not found'];
            return ['data' => $rows[0]];
        }
        if ($single === 'maybe') {
            return ['data' => $rows[0] ?? null];
        }
        return ['data' => $rows];
    }

    // ---- writes ----
    if (in_array($table, PUBLIC_READ, true) && !$admin && $op !== 'insert') {
        fail('Admin login required', 401);
    }
    if (!$admin && !(in_array($table, PUBLIC_INSERT, true) && $op === 'insert')) {
        fail('Admin login required', 401);
    }

    if ($op === 'insert' || $op === 'upsert') {
        $rows = $req['data'] ?? [];
        $rows = is_array($rows) && array_is_list($rows) ? $rows : [$rows];
        if ($rows === [] || !is_array($rows[0])) fail('No data');
        $inserted = [];
        $pdo->beginTransaction();
        try {
            foreach ($rows as $row) {
                if (!is_array($row)) fail('Bad row');
                if (isset($cols['id']) && empty($row['id'])) {
                    $row['id'] = uuid();
                }
                $names = [];
                $vals = [];
                foreach ($row as $k => $v) {
                    if (!isset($cols[$k])) fail("Unknown column $k on $table");
                    $names[] = qi($k);
                    $vals[] = to_db_value($v, $cols[$k]);
                }
                if ($names === []) fail('Empty row');
                $placeholders = implode(',', array_fill(0, count($names), '?'));
                $sql = 'INSERT INTO ' . qi($table) . ' (' . implode(',', $names) . ") VALUES ($placeholders)";
                if ($op === 'upsert') {
                    $onConflict = (string)($req['onConflict'] ?? 'id');
                    if (!isset($cols[$onConflict])) fail('Bad onConflict');
                    $updates = array_filter($names, fn($n) => $n !== qi($onConflict));
                    $sql .= ' ON DUPLICATE KEY UPDATE ' . implode(',', array_map(fn($n) => "$n = VALUES($n)", $updates));
                }
                $pdo->prepare($sql)->execute($vals);
                $inserted[] = $row;
            }
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            throw $e;
        }
        if (empty($req['returning'])) {
            return ['data' => null];
        }
        $out = [];
        foreach ($inserted as $row) {
            if (!isset($row['id'])) { $out[] = $row; continue; }
            $s = $pdo->prepare('SELECT * FROM ' . qi($table) . ' WHERE id = ?');
            $s->execute([$row['id']]);
            $r = $s->fetch();
            if ($r) $out[] = from_db_row($r, $cols);
        }
        return ['data' => $req['single'] ?? null ? ($out[0] ?? null) : $out];
    }

    if ($op === 'update' || $op === 'delete') {
        if ($filters === []) fail('Refusing ' . $op . ' without a filter');
        [$where, $params] = build_where($filters, $table);
        if ($op === 'delete') {
            $pdo->prepare('DELETE FROM ' . qi($table) . $where)->execute($params);
            return ['data' => null];
        }
        $data = is_array($req['data'] ?? null) ? $req['data'] : [];
        if ($data === []) fail('No data');
        $sets = [];
        $vals = [];
        foreach ($data as $k => $v) {
            if (!isset($cols[$k]) || $k === 'id') fail("Column $k cannot be updated");
            $sets[] = qi($k) . ' = ?';
            $vals[] = to_db_value($v, $cols[$k]);
        }
        $pdo->prepare('UPDATE ' . qi($table) . ' SET ' . implode(', ', $sets) . $where)->execute(array_merge($vals, $params));
        return ['data' => null];
    }

    fail('Unsupported op');
    return [];
}
