import { Links, Outlet, Scripts } from 'react-router';
import SiteLayout from './components/layout/Layout.jsx';
import './theme/color-scheme.css';

export function Layout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Jenkins Contributor Spotlight" />
                <meta name="twitter:card" content="summary_large_image" />
                <link rel="icon" type="image/svg+xml" href="/jenkins.svg" />
                <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
                <Links />
            </head>
            <body>
                <div id="root">{children}</div>
                <Scripts />
                <script src="https://unpkg.com/@webcomponents/webcomponentsjs@2.6.0/webcomponents-loader.js" />
                <script src="https://unpkg.com/lit@2.4.0/polyfill-support.js" />
                <script data="jio" src="https://unpkg.com/@jenkinsci/jenkins-io-components?module" type="module" />
                <script data="jio" noModule src="https://unpkg.com/@jenkinsci/jenkins-io-components" />
                <script type="module" src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.esm.js" />
                <script noModule src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.js" />
            </body>
        </html>
    );
}

export default function Root() {
    return (
        <SiteLayout>
            <Outlet />
        </SiteLayout>
    );
}
