/**
 * Simple zero-dependency Node.js in-memory CRUD app for AWS Elastic Beanstalk.
 * Data is stored in server memory (no database) and resets on restart/redeploy.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 8080;
const INDEX_HTML_PATH = path.join(__dirname, 'public', 'index.html');

const INITIAL_ITEMS = [
    { id: 1, title: 'Deploy to Elastic Beanstalk', note: 'Upload zip bundle to Node.js platform', done: true },
    { id: 2, title: 'Test Create, Update & Delete', note: 'Verify in-memory CRUD endpoints', done: false },
    { id: 3, title: 'Try Rolling Deployment', note: 'Observe zero-downtime release', done: false }
];

let nextId = 4;
let items = INITIAL_ITEMS.map((item) => ({ ...item }));

function sendJson(res, statusCode, payload) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', (chunk) => {
            raw += chunk;
            if (raw.length > 1e6) reject(new Error('Payload too large'));
        });
        req.on('end', () => {
            if (!raw.trim()) return resolve({});
            try {
                resolve(JSON.parse(raw));
            } catch {
                reject(new Error('Invalid JSON'));
            }
        });
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0];

    if (req.method === 'GET' && urlPath === '/health') {
        return sendJson(res, 200, {
            status: 'ok',
            uptimeSeconds: Math.round(process.uptime()),
            itemCount: items.length,
            memoryRssMb: Number((process.memoryUsage().rss / 1024 / 1024).toFixed(2)),
            timestamp: new Date().toISOString()
        });
    }

    if (req.method === 'GET' && (urlPath === '/' || urlPath === '/index.html')) {
        fs.readFile(INDEX_HTML_PATH, 'utf8', (err, html) => {
            if (err) return sendJson(res, 500, { error: 'Failed to load index.html' });
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
        });
        return;
    }

    if (req.method === 'GET' && urlPath === '/api/items') {
        return sendJson(res, 200, items);
    }

    if (req.method === 'POST' && urlPath === '/api/items') {
        try {
            const body = await readJsonBody(req);
            const title = String(body.title || '').trim();
            const note = String(body.note || '').trim();
            if (!title) return sendJson(res, 400, { error: 'Title is required' });

            const created = { id: nextId++, title, note, done: false };
            items.unshift(created);
            return sendJson(res, 201, created);
        } catch (err) {
            return sendJson(res, 400, { error: err.message });
        }
    }

    if (req.method === 'POST' && urlPath === '/api/reset') {
        nextId = 4;
        items = INITIAL_ITEMS.map((item) => ({ ...item }));
        return sendJson(res, 200, items);
    }

    const match = urlPath.match(/^\/api\/items\/(\d+)$/);
    if (match) {
        const id = Number(match[1]);
        const idx = items.findIndex((item) => item.id === id);
        if (idx === -1) return sendJson(res, 404, { error: 'Item not found' });

        if (req.method === 'PUT') {
            try {
                const body = await readJsonBody(req);
                if (body.title !== undefined) {
                    const title = String(body.title).trim();
                    if (!title) return sendJson(res, 400, { error: 'Title cannot be empty' });
                    items[idx].title = title;
                }
                if (body.note !== undefined) items[idx].note = String(body.note).trim();
                if (body.done !== undefined) items[idx].done = Boolean(body.done);
                return sendJson(res, 200, items[idx]);
            } catch (err) {
                return sendJson(res, 400, { error: err.message });
            }
        }

        if (req.method === 'DELETE') {
            const [removed] = items.splice(idx, 1);
            return sendJson(res, 200, { deleted: removed.id });
        }
    }

    sendJson(res, 404, { error: 'Not Found' });
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`[eb-nodejs-crud] Running on port ${PORT}`);
});

function shutdown(signal) {
    console.log(`[eb-nodejs-crud] Received ${signal}, draining connections...`);
    server.close(() => {
        console.log('[eb-nodejs-crud] Server closed cleanly');
        process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
