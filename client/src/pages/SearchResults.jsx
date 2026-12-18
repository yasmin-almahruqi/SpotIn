<<<<<<< Updated upstream
import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Spinner } from 'reactstrap';
import { fetchVenues } from '../features/venueSlice.js';
=======
import { Link, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Container, Row, Col } from 'reactstrap';
>>>>>>> Stashed changes
import VenueCard from '../components/VenueCard.jsx';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();
<<<<<<< Updated upstream
  const dispatch = useDispatch();
  const venues = useSelector((s) => s.venue.venues);
  const loading = useSelector((s) => s.venue.loading);

  useEffect(() => {
    dispatch(fetchVenues());
  }, [dispatch]);

  // The search text is compared with the venue name and area, without caring about capital letters.
  const text = q.toLowerCase();
  const results = venues.filter(
    (v) => v.available && (v.name.toLowerCase().includes(text) || v.area.toLowerCase().includes(text))
=======
  const venues = useSelector((s) => s.venues.list);

  const text = q.toLowerCase();
  const results = venues.filter(
    (v) => v.name.toLowerCase().includes(text) || v.area.toLowerCase().includes(text)
>>>>>>> Stashed changes
  );

  return (
    <Container className="py-4">
      <h1>Search results</h1>
<<<<<<< Updated upstream
      {loading ? (
        <div className="text-center"><Spinner color="primary" /></div>
      ) : (
        <p className="text-muted">
          {results.length === 0
            ? `No venues found for "${q}"`
            : `${results.length} venue${results.length === 1 ? '' : 's'} found for "${q}"`}
        </p>
      )}
=======
      <p className="text-muted">
        {results.length === 0
          ? `No venues found for "${q}"`
          : `${results.length} venue${results.length === 1 ? '' : 's'} found for "${q}"`}
      </p>
>>>>>>> Stashed changes
      <Link to="/" className="btn btn-outline-primary mb-4">Back to all venues</Link>
      {results.length > 0 && <h2 className="h4 mb-3">Matching venues</h2>}
      <Row className="g-4">
        {results.map((v) => (
<<<<<<< Updated upstream
          <Col md="4" key={v._id}><VenueCard venue={v} /></Col>
=======
          <Col md="4" key={v.id}><VenueCard venue={v} /></Col>
>>>>>>> Stashed changes
        ))}
      </Row>
    </Container>
  );
}
