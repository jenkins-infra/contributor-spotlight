import { writeFileSync } from 'node:fs';
import { canonicalPaths } from './contributor-paths.js';

const siteUrl = 'https://contributors.jenkins.io';
const output = new URL('../build/client/', import.meta.url);
const entries = canonicalPaths().map((path) => {
    const home = path === '/';
    return `    <url>
        <loc>${siteUrl}${path.split('/').map(encodeURIComponent).join('/')}</loc>
        <changefreq>${home ? 'daily' : 'weekly'}</changefreq>
        <priority>${home ? '1.0' : '0.8'}</priority>
    </url>`;
});

writeFileSync(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', output), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
