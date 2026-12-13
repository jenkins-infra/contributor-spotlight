import { useParams } from 'react-router-dom';
import NotFoundPage from '../not-found-page/NotFoundPage.jsx';
import ContributorDetails from './contributor-details.jsx';
import { sourcePathFor } from '../../utils/contributorLoad.js';

export default function ContributorRoute() {
    const { slug } = useParams();
    return sourcePathFor(slug) ? <ContributorDetails /> : <NotFoundPage />;
}
