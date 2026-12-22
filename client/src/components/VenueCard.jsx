import { Link } from 'react-router-dom';
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';
import { FaStar } from 'react-icons/fa';

// avgRating comes from the server (worked out from the reviews collection). It is null when there are no reviews.
export default function VenueCard({ venue }) {
  return (
    <Card className="h-100 overflow-hidden">
      {venue.image ? <img className="photo" src={venue.image} alt={venue.name} /> : <div className="photo" />}
      <CardBody className="d-flex flex-column gap-1">
        <CardTitle tag="h5" className="mb-0">{venue.name}</CardTitle>
        <CardText className="text-muted small mb-1">{venue.area} · {venue.maxGuests} guests</CardText>
        <CardText>
          OMR {venue.pricePerHour} / hour{' '}
          {venue.avgRating && <span className="ms-2"><FaStar className="stars" /> {venue.avgRating.toFixed(1)}</span>}
        </CardText>
        <Link to={`/venues/${venue._id}`} className="btn btn-primary mt-auto">View Details</Link>
      </CardBody>
    </Card>
  );
}
