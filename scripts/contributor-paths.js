import { readdirSync } from 'node:fs';
import { legacySlugs } from '../src/utils/contributorAliases.js';

const contributorsDir = new URL('../src/contributors/', import.meta.url);

function contributorPath(slug) {
    return `/pages/contributors/${slug}/`;
}

export function canonicalPaths() {
    const slugs = readdirSync(contributorsDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith('.adoc'))
        .map((entry) => entry.name.slice(0, -5))
        .sort();
    return ['/', ...slugs.map(contributorPath)];
}

export function prerenderPaths() {
    // Router matches prerendered paths without their trailing slash, but still
    // writes each page to a nested index.html.
    return [...canonicalPaths(), ...Object.keys(legacySlugs).map(contributorPath)]
        .map((path) => path === '/' ? path : path.slice(0, -1));
}
