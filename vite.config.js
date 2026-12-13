import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import { prerenderPaths } from './scripts/contributor-paths.js';

function previewNotFound() {
    const routes = new Set(prerenderPaths().filter((path) => path !== '/').map(encodeURI));
    const documents = new Set(['/index.html', '/__spa-fallback.html']);
    for (const path of routes) documents.add(`${path}/index.html`);

    return {
        name: 'preview-not-found',
        configurePreviewServer(server) {
            const fallback = resolve(server.config.root, server.config.build.outDir, '__spa-fallback.html');

            server.middlewares.use((req, res, next) => {
                if (!['GET', 'HEAD'].includes(req.method)) return next();

                const [path, query] = req.url.split(/\?(.*)/s, 2);
                if (!routes.has(path)) return next();

                res.writeHead(308, { Location: `${path}/${query === undefined ? '' : `?${query}`}` });
                res.end();
            });

            return () => server.middlewares.use((req, res, next) => {
                if (
                    !['GET', 'HEAD'].includes(req.method) ||
                    !req.headers.accept?.includes('text/html') ||
                    documents.has(req.url.split('?')[0])
                ) {
                    return next();
                }

                readFile(fallback).then((html) => {
                    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                    res.end(req.method === 'HEAD' ? undefined : html);
                }, next);
            });
        },
    };
}

export default defineConfig(({ isPreview }) => ({
    appType: isPreview ? 'mpa' : undefined,
    define: {
        'import.meta.env.GITHUB_BRANCH': JSON.stringify(process.env.GITHUB_BRANCH || 'main'),
    },
    plugins: isPreview ? [previewNotFound()] : [reactRouter()],
}));
