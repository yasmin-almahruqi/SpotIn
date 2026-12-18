<<<<<<< Updated upstream
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Spinner, Alert } from 'reactstrap';
import { fetchVenues } from '../features/venueSlice.js';
import VenueCard from '../components/VenueCard.jsx';

export default function Home() {
  const dispatch = useDispatch();
  const venues = useSelector((s) => s.venue.venues);
  const loading = useSelector((s) => s.venue.loading);
  const error = useSelector((s) => s.venue.error);

  // Load the venues when the page opens.
  useEffect(() => {
    dispatch(fetchVenues());
  }, [dispatch]);

  // Customers see only the venues that the admin marked as available.
  const available = venues.filter((v) => v.available);
=======
import { useSelector } from 'react-redux';
import { Container, Row, Col } from 'reactstrap';
import VenueCard from '../components/VenueCard.jsx';

export default function Home() {
  const venues = useSelector((s) => s.venues.list);
>>>>>>> Stashed changes

  return (
    <Container className="py-4">
      <h1>Find the perfect venue for your event</h1>
      <p className="text-muted">Search, compare and book venues for weddings, conferences, birthdays and more.</p>
      <h2 className="h4 mb-3">Available Venues</h2>
<<<<<<< Updated upstream
      {loading && <div className="text-center"><Spinner color="primary" /></div>}
      {error && <Alert color="danger">{error}</Alert>}
      <Row className="g-4">
        {available.map((v) => (
          <Col md="4" key={v._id}><VenueCard venue={v} /></Col>
=======
      <Row className="g-4">
        {venues.map((v) => (
          <Col md="4" key={v.id}><VenueCard venue={v} /></Col>
>>>>>>> Stashed changes
        ))}
      </Row>
    </Container>
  );
}
