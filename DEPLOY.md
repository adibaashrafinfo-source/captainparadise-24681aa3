# Deploy (cPanel + MySQL)

Frontend (React) and backend (PHP 8 + MySQL API in `api/`) are built together into `dist/cpanel/`.

## 1. Create the MySQL database (cPanel)
1. cPanel > **MySQL Databases**: create a database and a user, grant the user **ALL PRIVILEGES**.
2. Note: host (usually `localhost`), database name, user, password.

## 2. Server config
1. Copy `api/config.sample.php` to `api/config.php` on the server and fill in the DB values.
2. Set `setup_token` to a long random string. `api/config.php` must never be committed.

## 3. Install
1. Open `https://<your-domain>/api/setup.php?token=<setup_token>`.
2. Creates all tables and the first admin account (email + password).
3. Delete `api/setup.php` from the server afterwards.

## 4. Automatic deploy (GitHub Actions)
Every push to `main` runs `.github/workflows/deploy-cpanel.yml` and uploads `dist/cpanel/` over FTP.
Add these repository secrets (Settings > Secrets and variables > Actions):
- `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`
- `FTP_SERVER_DIR`: the web root, e.g. `/public_html/`

The upload excludes `api/config.php` and `uploads/`, so server-side config and uploaded images survive deploys.

## Local development
```sh
bun install
php -S 127.0.0.1:8081 -t .        # PHP API (needs api/config.php pointing at a local MySQL)
API_PROXY=http://127.0.0.1:8081 npm run dev
```

## Notes
- Admin login uses a PHP session cookie. Password reset by email is not available: an admin changes the password while logged in.
- Checkout prices are looked up on the server from `agro_products`. Browser-sent prices are ignored.
