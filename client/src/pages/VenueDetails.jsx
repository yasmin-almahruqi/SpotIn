import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Container, Row, Col, Card, CardBody, Badge } from 'reactstrap';
import { FaStar, FaRegStar, FaMapMarkedAlt } from 'react-icons/fa';
import { avgRating } from '../utils.js';

const Stars = ({ n }) => (
  <span className="stars">
    {[1, 2, 3, 4, 5].map((i) => (i <= n ? <FaStar key={i} /> : <FaRegStar key={i} />))}
  </span>
);

export default function VenueDetails() {
  const { id } = useParams();
  const venues = useSelector((s) => s.venues.list);
  const reviews = useSelector((s) => s.reviews.list);
  const venue = venues.find((v) => v.id === Number(id));

  if (!venue) {
    return (
      <Container className="py-4">
        <Link to="/">← Back to venues</Link>
        <h1 className="mt-3">Venue not found</h1>
      </Container>
    );
  }

  const venueReviews = reviews.filter((r) => r.venueId === venue.id);
  const rating = avgRating(reviews, venue.id);

  return (
    <Container className="py-4">
      <Link to="/" className="small fw-semibold">← Back to venues</Link>
      <Row className="g-4 mt-1">
        <Col md="7" className="d-flex flex-column gap-4">
          <div className="photo big" />
          <Card>
            <CardBody>
              <h2 className="h5">Ratings &amp; Reviews</h2>
              {rating ? (
                <div className="mb-2">
                  <span className="fs-4 fw-bold">{rating.toFixed(1)}</span>{' '}
                  <Stars n={Math.round(rating)} />{' '}
                  <span className="small text-muted">average from {venueReviews.length} reviews</span>
                </div>
              ) : (
                <p className="small text-muted">No reviews yet.</p>
              )}
              {venueReviews.map((r) => (
                <div key={r.id} className="mt-3">
                  <div><b>{r.name}</b> <Stars n={r.stars} /></div>
                  <div className="small text-muted">{r.text}</div>
                </div>
              ))}
            </CardBody>
          </Card>
        </Col>

        <Col md="5">
          <Card>
            <CardBody className="d-flex flex-column gap-2">
              <h1 className="h3">{venue.name}</h1>
              <div className="small text-muted">
                {venue.address} ·{' '}
                <a href={`https://www.google.com/maps?q=${venue.lat},${venue.lng}`} target="_blank" rel="noreferrer">
                  <FaMapMarkedAlt /> <b>View on Google Maps</b>
                </a>
              </div>
              <div className="fs-3 fw-bold text-primary">OMR {venue.pricePerHour} / hour</div>
              <div><b>Maximum guests:</b> {venue.maxGuests}</div>
              <p className="small text-muted mb-1">{venue.description}</p>
              <div className="small fw-semibold">Facilities</div>
              <div className="d-flex gap-2 flex-wrap mb-2">
                {venue.facilities.map((f) => <Badge color="primary" pill key={f}>{f}</Badge>)}
              </div>
              <Link to={`/book/${venue.id}`} className="btn btn-primary">Book Now</Link>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
