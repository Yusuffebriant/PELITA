const fs = require("fs");
const path = require("path");

// frontend/dist  ->  backend/public/app
const src = path.join(__dirname, "..", "dist");
const dest = path.resolve(__dirname, "..", "..", "backend", "public", "app");

if (!fs.existsSync(src)) {
    console.error("Folder dist tidak ditemukan. Jalankan expo export dulu.");
    process.exit(1);
}

fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(src, dest, { recursive: true });

console.log("Berhasil disalin ke:", dest);