// Assembles dist/cpanel/ = static React build + PHP API + uploads lockdown, ready for cPanel public_html.
// api/config.php is NOT included (create it on the server from api/config.sample.php).
import { cpSync, copyFileSync, mkdirSync, renameSync, rmSync, existsSync } from "node:fs";

const staging = ".cpanel-src";
const out = "dist/cpanel";
rmSync(staging, { recursive: true, force: true });
renameSync("dist", staging); // vite output moves aside so dist/cpanel can be created inside dist/
mkdirSync(out, { recursive: true });
cpSync(staging, out, { recursive: true });
cpSync("api", `${out}/api`, { recursive: true, filter: (src) => !/config\.php$/.test(src) });
mkdirSync(`${out}/uploads`, { recursive: true });
copyFileSync("uploads/.htaccess", `${out}/uploads/.htaccess`);
copyFileSync("deploy/cpanel.htaccess", `${out}/.htaccess`);
rmSync(staging, { recursive: true, force: true });
if (!existsSync(`${out}/index.html`)) throw new Error("index.html missing from build");
console.log("cPanel bundle ready:", out);
