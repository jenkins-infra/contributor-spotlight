import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';

import { slugs, loadContributor } from '../../utils/contributorLoad';
import ContributorCard from '../../components/contributor-card/ContributorCard';
import HeroSection from '../../components/hero-section/HeroSection';
import SpotLight from '../../components/spotlight/ContributorSpotlight';
import ThankYouNote from '../../components/thank-you/ThankYouNote';
import './LandingPage.css';

function LandingPage() {
    const [searchQuery, setSearchQuery] = useState('');

    const contributors = useMemo(
        () =>
            slugs.map((slug) => ({
                slug,
                ...loadContributor(slug),
            })),
        []
    );

    const featuredContributor = contributors.find(
        (contributor) => contributor.pageAttributes.featured === 'true'
    );

    const fuse = useMemo(
        () =>
            new Fuse(contributors, {
                keys: [
                    'title',
                    'pageAttributes.github',
                    'pageAttributes.location',
                ],
                threshold: 0.3,
                ignoreLocation: true,
            }),
        [contributors]
    );

    const trimmedQuery = searchQuery.trim();
    const filteredContributors = trimmedQuery
        ? fuse.search(trimmedQuery).map((result) => result.item)
        : contributors;

    return (
        <main className='landing-page'>
            <title>Jenkins Contributor Spotlight</title>
            <meta property='og:title' content='Jenkins Contributor Spotlight' />
            <meta property='og:image' content='https://contributors.jenkins.io/opengraph.png' />
            <meta property='og:url' content='https://contributors.jenkins.io' />
            <meta
                property='og:description'
                content='Contributors behind Jenkins and the people shaping its community around the world.'
            />

            <HeroSection />

            {featuredContributor && (
                <SpotLight contributor={featuredContributor} />
            )}

            <section className='contributors-section'>
                <h2 className='contributors-heading'>
                    Meet our contributors
                </h2>
                <div className='contributors-search'>
                    <input
                        type='search'
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder='Search contributors...'
                        aria-label='Search contributors'
                    />
                </div>

                {filteredContributors.length > 0 ? (
                    <div className='contributors-grid'>
                        {filteredContributors.map((contributor) => (
                            <ContributorCard
                                key={contributor.slug}
                                contributor={contributor}
                            />
                        ))}
                    </div>
                ) : (
                    <p className='contributors-no-results'>
                        No contributors found for "{searchQuery}".
                    </p>
                )}
            </section>

            <ThankYouNote />
        </main>
    );
}

export default LandingPage;
