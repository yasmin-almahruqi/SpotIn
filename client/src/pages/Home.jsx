import { useSelector } from 'react-redux';
import { Container, Row, Col } from 'reactstrap';
import VenueCard from '../components/VenueCard.jsx';

export default function Home() {
  const venues = useSelector((s) => s.venues.list);

  return (
    <Container className="py-4">
      <h1>Find the perfect venue for your event</h1>
      <p className="text-muted">Search, compare and book venues for weddings, conferences, birthdays and more.</p>
      <h2 className="h4 mb-3">Available Venues</h2>
      <Row className="g-4">
        {venues.map((v) => (
          <Col md="4" key={v.id}><VenueCard venue={v} /></Col>
        ))}
      </Row>
    </Container>
  );
}
