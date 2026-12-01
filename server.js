/**
 * Zero-dependency Node.js web server for AWS Elastic Beanstalk demonstration.
 * Listens on process.env.PORT (Elastic Beanstalk Node.js platform defaults to 8080).
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const PORT = Number(process.env.PORT) || 8080;
const APP_VERSION = process.env.APP_VERSION || 'v1.0.0';
const ENV_NAME = process.env.ENV_NAME || 'production';
const INDEX_HTML_PATH = path.join(__dirname, 'public', 'index.html');

function sendJson(res, statusCode, payload) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload, null, 2));
}

function getRuntimeInfo() {
    return {
        service: 'eb-nodejs-demo',
        version: APP_VERSION,
        environment: ENV_NAME,
        hostname: os.hostname(),
        platform: `${os.platform()} (${os.arch()})`,
        nodeVersion: process.version,
        port: PORT,
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
    };
}

const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];

    if (req.method === 'GET' && urlPath === '/health') {
        return sendJson(res, 200, {
            status: 'healthy',
            version: APP_VERSION,
            hostname: os.hostname(),
            timestamp: new Date().toISOString()
        });
    }

    if (req.method === 'GET' && urlPath === '/api/info') {
        return sendJson(res, 200, getRuntimeInfo());
    }

    if (req.method === 'GET' && (urlPath === '/' || urlPath === '/index.html')) {
        fs.readFile(INDEX_HTML_PATH, 'utf8', (err, html) => {
            if (err) {
                return sendJson(res, 500, { error: 'Failed to load index.html' });
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
        });
        return;
    }

    sendJson(res, 404, { error: 'Not Found', path: urlPath });
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`[eb-nodejs-demo] Listening on port ${PORT} (${APP_VERSION} / ${ENV_NAME})`);
});
