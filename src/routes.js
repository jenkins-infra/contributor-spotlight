import { index, route } from '@react-router/dev/routes';

export default [
    index('pages/landing-page/LandingPage.jsx'),
    route('pages/contributors/:slug', 'pages/contributor-page/contributor-route.jsx'),
    route('*', 'pages/not-found-page/NotFoundPage.jsx'),
];
