import { Link } from 'react-router-dom';
<<<<<<< Updated upstream
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';
import { FaStar } from 'react-icons/fa';

// avgRating comes from the server (worked out from the reviews collection). It is null when there are no reviews.
export default function VenueCard({ venue }) {
=======
import { useSelector } from 'react-redux';
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';
import { FaStar } from 'react-icons/fa';
import { avgRating } from '../utils.js';

export default function VenueCard({ venue }) {
  const reviews = useSelector((s) => s.reviews.list);
  const rating = avgRating(reviews, venue.id);

>>>>>>> Stashed changes
  return (
    <Card className="h-100 overflow-hidden">
      <div className="photo" />
      <CardBody className="d-flex flex-column gap-1">
        <CardTitle tag="h5" className="mb-0">{venue.name}</CardTitle>
        <CardText className="text-muted small mb-1">{venue.area} · {venue.maxGuests} guests</CardText>
        <CardText>
<<<<<<< Updated upstream
          OMR {venue.pricePerHour} / hour{' '}
          {venue.avgRating && <span className="ms-2"><FaStar className="stars" /> {venue.avgRating.toFixed(1)}</span>}
        </CardText>
        <Link to={`/venues/${venue._id}`} className="btn btn-primary mt-auto">View Details</Link>
=======
          OMR {venue.pricePerHour} / hour {rating && <span className="ms-2"><FaStar className="stars" /> {rating.toFixed(1)}</span>}
        </CardText>
        <Link to={`/venues/${venue.id}`} className="btn btn-primary mt-auto">View Details</Link>
>>>>>>> Stashed changes
      </CardBody>
    </Card>
  );
}
