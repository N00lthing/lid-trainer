/**
 * Small static server for development and tests: `npm start`, then open the printed address.
 * It sends no caching headers, so a reload always shows the current files.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

/** Starts the server; port 0 takes any free port. Only this computer can reach it. */
function serve(port = 0) {
  const server = http.createServer((request, response) => {
    let file;
    try {
      file = path.join(ROOT, decodeURIComponent(request.url.split('?')[0]));
    } catch {
      response.writeHead(400).end();
      return;
    }
    if (file.endsWith(path.sep)) file += 'index.html';
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, {
      'content-type': TYPES[path.extname(file)] || 'text/plain',
      'cache-control': 'no-cache',
    });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}

module.exports = { serve };

if (require.main === module)
  serve(Number(process.env.PORT) || 8000).then((server) =>
    console.log(`Integration App: http://localhost:${server.address().port}/`),
  );
