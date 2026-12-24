import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WWW_DIR = path.join(__dirname, 'www');
const KIT_DIR = path.join(__dirname, 'android-apk-kit');
const DIST_DIR = path.join(__dirname, 'downloads');
const PORT = Number(process.env.PORT || 8080);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.zip': 'application/zip'
};

function createZipFromEntries(targetZip, entries) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(DIST_DIR, { recursive: true });
    if (fs.existsSync(targetZip)) {
      return resolve(targetZip);
    }
    const stageDir = fs.mkdtempSync(path.join(DIST_DIR, '.stage-'));
    try {
      for (const entry of entries) {
        const dest = path.join(stageDir, entry.name);
        fs.cpSync(entry.src, dest, { recursive: true });
      }
      const srcEsc = stageDir.replace(/'/g, "''");
      const zipEsc = targetZip.replace(/'/g, "''");
      const psCmd = `Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${srcEsc}', '${zipEsc}', [System.IO.Compression.CompressionLevel]::Optimal, $false)`;
      execFile('powershell.exe', ['-NoProfile', '-Command', psCmd], (err) => {
        fs.rmSync(stageDir, { recursive: true, force: true });
        if (err) reject(err);
        else resolve(targetZip);
      });
    } catch (e) {
      fs.rmSync(stageDir, { recursive: true, force: true });
      reject(e);
    }
  });
}

function sendFile(res, filePath, extraHeaders = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    ...extraHeaders
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    // Health check endpoint
    if (pathname === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, app: 'Pet & Animal Care', offlineReady: true }));
      return;
    }

    // Download endpoint: Complete Standalone Offline Web App Bundle (.zip)
    if (pathname === '/download/pet-care-offline.zip') {
      const zipPath = path.join(DIST_DIR, 'pet-care-offline.zip');
      await createZipFromEntries(zipPath, [{ src: WWW_DIR, name: 'www' }]);
      sendFile(res, zipPath, {
        'Content-Disposition': 'attachment; filename="pet-care-offline.zip"',
        'Cache-Control': 'no-store'
      });
      return;
    }

    // Download endpoint: Ready-to-Build Android APK Capacitor Kit (.zip)
    if (pathname === '/download/pet-care-android-apk-kit.zip') {
      const zipPath = path.join(DIST_DIR, 'pet-care-android-apk-kit.zip');
      const kitEntries = fs.readdirSync(KIT_DIR).map((name) => ({
        src: path.join(KIT_DIR, name),
        name
      }));
      await createZipFromEntries(zipPath, [{ src: WWW_DIR, name: 'www' }, ...kitEntries]);
      sendFile(res, zipPath, {
        'Content-Disposition': 'attachment; filename="pet-care-android-apk-kit.zip"',
        'Cache-Control': 'no-store'
      });
      return;
    }

    // Static serving from ./www
    let targetPath = pathname === '/' ? path.join(WWW_DIR, 'index.html') : path.join(WWW_DIR, pathname);
    const resolved = path.resolve(targetPath);

    // Prevent path traversal outside www/
    if (!resolved.startsWith(path.resolve(WWW_DIR))) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      const noCache = path.basename(resolved) === 'sw.js' || path.basename(resolved) === 'index.html';
      sendFile(res, resolved, noCache ? { 'Cache-Control': 'no-cache' } : {});
      return;
    }

    // SPA fallback
    const fallback = path.join(WWW_DIR, 'index.html');
    if (fs.existsSync(fallback)) {
      sendFile(res, fallback, { 'Cache-Control': 'no-cache' });
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Server Error: ${err.message}`);
  }
});

function getLanIps() {
  const ips = [];
  for (const addrs of Object.values(os.networkInterfaces())) {
    for (const a of addrs || []) {
      if (a.family === 'IPv4' && !a.internal) ips.push(a.address);
    }
  }
  return ips;
}

server.listen(PORT, '0.0.0.0', () => {
  const lanIps = getLanIps();
  console.log(`\n🐾 Pet & Animal Care is running!`);
  console.log(`   This PC (App):     http://localhost:${PORT}`);
  if (lanIps.length) {
    console.log(`   Phone (same Wi-Fi): http://${lanIps[0]}:${PORT}`);
    console.log(`   Phone Offline ZIP:  http://${lanIps[0]}:${PORT}/download/pet-care-offline.zip`);
    console.log(`   Phone APK Kit ZIP:  http://${lanIps[0]}:${PORT}/download/pet-care-android-apk-kit.zip`);
  }
  console.log(`   Local APK Kit ZIP: http://localhost:${PORT}/download/pet-care-android-apk-kit.zip\n`);
});
