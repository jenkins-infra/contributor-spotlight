import { prerenderPaths } from './scripts/contributor-paths.js';

export default {
    appDirectory: 'src',
    ssr: false,
    prerender: prerenderPaths,
};
