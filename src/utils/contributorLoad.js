import contributorsData from '../data/contributors.json';
import { legacySlugs } from './contributorAliases.js';

const avatarFiles = import.meta.glob('/static/avatar/**/*', {
    query: '?url',
    import: 'default',
    eager: true,
});

function getAvatar(path) {
    if (!path) return '';

    const match = Object.entries(avatarFiles).find(([key]) =>
        key.endsWith(path)
    );

    return match?.[1] ?? '';
}

const slugs = Object.keys(contributorsData).sort();

export { slugs };

function resolveSlug(slug) {
    return Object.hasOwn(legacySlugs, slug) ? legacySlugs[slug] : slug;
}

export function sourcePathFor(requestedSlug) {
    const slug = resolveSlug(requestedSlug);

    return Object.hasOwn(contributorsData, slug) ? `src/contributors/${slug}.adoc` : null;
}

export function loadContributor(requestedSlug) {
    const slug = resolveSlug(requestedSlug);

    if (!Object.hasOwn(contributorsData, slug)) {
        throw new Error(`Contributor "${slug}" not found.`);
    }

    const entry = contributorsData[slug];
    return {
        slug,
        html: entry.html,
        title: entry.title,
        pageAttributes: {
            ...entry.pageAttributes,
            image: getAvatar(entry.pageAttributes.image),
        },
        sourcePath: sourcePathFor(slug),
    };
}
