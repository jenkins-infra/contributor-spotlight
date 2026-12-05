import { useLocation, useMatches } from 'react-router-dom';
import { useEffect } from 'react';
import JioNavbar from './JioNavbar';
import JioFooter from './JioFooter';
import { sourcePathFor } from '../../utils/contributorLoad';

const SITE_URL = 'https://contributors.jenkins.io';
const GITHUB_REPO = 'jenkins-infra/contributor-spotlight';
const GITHUB_BRANCH = import.meta.env.GITHUB_BRANCH;

function Layout({ children }) {
  const matches = useMatches();
  const location = useLocation();
  const contributorMatch = matches.find((match) => match.params?.slug);
  const sourcePath = contributorMatch
    ? sourcePathFor(contributorMatch.params.slug)
    : null;

useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}, [location.pathname]);

  return (
    <>
      <JioNavbar property={SITE_URL} />
      {children}
      <JioFooter
        property={SITE_URL}
        sourcePath={sourcePath}
        githubRepo={GITHUB_REPO}
        githubBranch={GITHUB_BRANCH}
      />
    </>
  );
}

export default Layout;
