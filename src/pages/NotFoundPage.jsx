import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page not found · Glazewright Cone Chart');

  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <p className="kicker">404 · Nothing on this shelf</p>
      <h1 className="page-title" id="not-found-heading">
        That page is not in the glaze room
      </h1>
      <p className="page-lead">
        Glazewright keeps exactly two pages: the recipe and swatch wall at home, and the kiln cone
        chart. Pick one of them below.
      </p>
      <p className="not-found__links">
        <Link className="text-link" to="/">
          Glaze recipes and test tiles
        </Link>
        <Link className="text-link" to="/cones">
          Kiln cone chart
        </Link>
      </p>
    </section>
  );
}
