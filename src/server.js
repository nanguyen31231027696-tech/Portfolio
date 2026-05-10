const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const publicRoot = path.join(projectRoot, 'public');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function isWithin(basePath, targetPath) {
  const relativePath = path.relative(basePath, targetPath);
  return relativePath && !relativePath.startsWith('..') && !path.isAbsolute(relativePath);
}

function findCandidate(requestPath) {
  const normalizedPath = path.normalize(decodeURIComponent(requestPath)).replace(/^([/\\])+/, '');
  const candidates = [];

  if (requestPath === '/' || requestPath === '') {
    candidates.push(path.join(publicRoot, 'index.html'));
  } else {
    candidates.push(path.join(publicRoot, normalizedPath));
    candidates.push(path.join(projectRoot, normalizedPath));
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      const stat = fs.statSync(candidate);
      if (stat.isFile()) {
        if (isWithin(publicRoot, candidate) || isWithin(projectRoot, candidate)) {
          return candidate;
        }
      }
      if (stat.isDirectory()) {
        const indexFile = path.join(candidate, 'index.html');
        if (fs.existsSync(indexFile) && fs.statSync(indexFile).isFile()) {
          return indexFile;
        }
      }
    }
  }

  return null;
}

function sendFile(response, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const type = mimeTypes[ext] || 'application/octet-stream';
  response.writeHead(200, { 'Content-Type': type });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer((request, response) => {
  if (!request.url) {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  const { pathname } = new URL(request.url, 'http://127.0.0.1');
  const filePath = findCandidate(pathname);

  if (!filePath) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  sendFile(response, filePath);
});

const port = Number(process.env.PORT || 3000);

server.listen(port, () => {
  console.log(`Portfolio server running at http://127.0.0.1:${port}`);
});