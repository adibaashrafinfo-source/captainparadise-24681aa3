<?php
declare(strict_types=1);

const UPLOAD_FOLDERS = ['agro', 'resort', 'property', 'blog', 'plots', 'site', 'kingdom', 'career', 'general'];
const PUBLIC_UPLOAD_FOLDERS = ['career']; // job applicants may attach a CV without logging in

/**
 * Stores a file under <project>/uploads/<folder>/. Client sends multipart: "path" = "folder/name.ext", "file".
 * Returns { path, publicUrl }. uploads/ is served by the web server (see uploads/.htaccess for PHP lockdown).
 */
function handle_upload(): void
{
    require_csrf_header();
    $path = (string)($_POST['path'] ?? '');
    $file = $_FILES['file'] ?? null;
    if (!$file || $file['error'] !== UPLOAD_ERR_OK) fail('Upload failed');
    if (!preg_match('#^([a-z]+)/[A-Za-z0-9._-]+$#', $path, $m) || !in_array($m[1], UPLOAD_FOLDERS, true)) {
        fail('Invalid upload path');
    }
    $folder = $m[1];
    if (!in_array($folder, PUBLIC_UPLOAD_FOLDERS, true)) {
        require_admin();
    }
    if ($file['size'] > 5 * 1024 * 1024) fail('File is larger than 5 MB');

    $allowed = [
        'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif',
        'application/pdf' => 'pdf', 'application/msword' => 'doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx',
    ];
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset($allowed[$mime])) fail('File type not allowed');
    if ($folder === 'career' && !in_array($mime, ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], true)) {
        fail('CV must be PDF or Word');
    }

    $name = bin2hex(random_bytes(8)) . '-' . time() . '.' . $allowed[$mime];
    $dir = dirname(__DIR__, 2) . '/uploads/' . $folder;
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) fail('Storage unavailable', 500);
    if (!move_uploaded_file($file['tmp_name'], "$dir/$name")) fail('Could not save file', 500);

    $rel = "$folder/$name";
    json_out(['path' => $rel, 'publicUrl' => "/uploads/$rel"]);
}
