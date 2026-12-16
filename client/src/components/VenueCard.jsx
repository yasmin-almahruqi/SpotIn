import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';
import { FaStar } from 'react-icons/fa';
import { avgRating } from '../utils.js';

export default function VenueCard({ venue }) {
  const reviews = useSelector((s) => s.reviews.list);
  const rating = avgRating(reviews, venue.id);

  return (
    <Card className="h-100 overflow-hidden">
      <div className="photo" />
      <CardBody className="d-flex flex-column gap-1">
        <CardTitle tag="h5" className="mb-0">{venue.name}</CardTitle>
        <CardText className="text-muted small mb-1">{venue.area} · {venue.maxGuests} guests</CardText>
        <CardText>
          OMR {venue.pricePerHour} / hour {rating && <span className="ms-2"><FaStar className="stars" /> {rating.toFixed(1)}</span>}
        </CardText>
        <Link to={`/venues/${venue.id}`} className="btn btn-primary mt-auto">View Details</Link>
      </CardBody>
    </Card>
  );
}
