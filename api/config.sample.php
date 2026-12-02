<?php
// Copy this file to api/config.php on the server (cPanel) and fill in the values.
// api/config.php is git-ignored. Never commit real credentials.
return [
    'db' => [
        'host' => 'localhost',      // cPanel: usually localhost
        'port' => 3306,
        'name' => 'cpanel_user_captain',
        'user' => 'cpanel_user_captain',
        'pass' => 'CHANGE_ME',
    ],
    // Token required to open api/setup.php (install / create first admin). Use a long random string.
    'setup_token' => 'CHANGE_ME_LONG_RANDOM',
    // Cookies are sent over HTTPS only when the request is HTTPS (set true on production).
    'secure_cookies' => true,
];
