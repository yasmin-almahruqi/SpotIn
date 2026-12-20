import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Card, CardBody, Badge, Spinner } from 'reactstrap';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { fetchVenues } from '../features/venueSlice.js';
import { fetchReviews } from '../features/reviewSlice.js';
import { fmtDate } from '../utils.js';

const Stars = ({ n }) => (
  <span className="stars">
    {[1, 2, 3, 4, 5].map((i) => (i <= n ? <FaStar key={i} /> : <FaRegStar key={i} />))}
  </span>
);

export default function VenueDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const venues = useSelector((s) => s.venue.venues);
  const loading = useSelector((s) => s.venue.loading);
  const reviews = useSelector((s) => s.review.reviews);

  // Load the venues and the reviews of this venue when the page opens.
  useEffect(() => {
    dispatch(fetchVenues());
    dispatch(fetchReviews(id));
  }, [dispatch, id]);

  const venue = venues.find((v) => v._id === id);

  if (!venue) {
    return (
      <Container className="py-4">
        <Link to="/">← Back to venues</Link>
        {loading ? (
          <div className="text-center mt-4"><Spinner color="primary" /></div>
        ) : (
          <h1 className="mt-3">Venue not found</h1>
        )}
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Link to="/" className="small fw-semibold">← Back to venues</Link>
      <Row className="g-4 mt-1">
        <Col md="7" className="d-flex flex-column gap-4">
          {/* Photo of the venue (only when it has one) */}
          {venue.image && <img className="photo big" src={venue.image} alt={venue.name} />}
          {/* Location of the venue on Google Maps */}
          <iframe
            title="Venue location"
            className="map"
            src={`https://maps.google.com/maps?q=${venue.lat},${venue.lng}&output=embed`}
          />
          <Card>
            <CardBody>
              <h2 className="h5">Ratings &amp; Reviews</h2>
              {venue.avgRating ? (
                <div className="mb-2">
                  <span className="fs-4 fw-bold">{venue.avgRating.toFixed(1)}</span>{' '}
                  <Stars n={Math.round(venue.avgRating)} />{' '}
                  <span className="small text-muted">average from {venue.reviewCount} reviews</span>
                </div>
              ) : (
                <p className="small text-muted">No reviews yet.</p>
              )}
              {reviews.map((r) => (
                <div key={r._id} className="mt-3">
                  <div>
                    <b>{r.name}</b> <Stars n={r.stars} />{' '}
                    {r.recommend && <Badge color="success" pill>Recommends</Badge>}
                  </div>
                  <div className="small text-muted">{fmtDate(r.createdAt)}</div>
                  <div className="small">{r.text}</div>
                </div>
              ))}
            </CardBody>
          </Card>
        </Col>

        <Col md="5">
          <Card>
            <CardBody className="d-flex flex-column gap-2">
              <h1 className="h3">{venue.name}</h1>
              <div className="small text-muted">{venue.address}</div>
              <div className="fs-3 fw-bold text-primary">OMR {venue.pricePerHour} / hour</div>
              <div><b>Maximum guests:</b> {venue.maxGuests}</div>
              <p className="small text-muted mb-1">{venue.description}</p>
              <div className="small fw-semibold">Facilities</div>
              <div className="d-flex gap-2 flex-wrap mb-2">
                {venue.facilities.map((f) => <Badge color="primary" pill key={f}>{f}</Badge>)}
                {venue.decoration && <Badge color="primary" pill>Decoration</Badge>}
              </div>
              <Link to={`/book/${venue._id}`} className="btn btn-primary">Book Now</Link>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}