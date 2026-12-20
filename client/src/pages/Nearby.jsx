import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Card, CardBody, Badge, Alert, Button, Spinner } from 'reactstrap';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { fetchVenues } from '../features/venueSlice.js';
import { distanceKm } from '../utils.js';

export default function Nearby() {
  const dispatch = useDispatch();
  const venues = useSelector((s) => s.venue.venues);
  const loading = useSelector((s) => s.venue.loading);
  const [lat, setLat] = useState();
  const [lng, setLng] = useState();
  const [problem, setProblem] = useState('');

  // Location-Based Service: ask the browser for the real position of the user.
  const getLocation = () => {
    setProblem('');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude);
          setLng(pos.coords.longitude);
        },
        () => setProblem('We need your location to find the venues near you. Please allow location access in the browser and try again.')
      );
    } else {
      setProblem('This browser does not support location.');
    }
  };

  useEffect(() => {
    dispatch(fetchVenues());
    getLocation();
  }, [dispatch]);

  // Distance from the user to every venue, then the closest first. No fixed coordinates are used.
  const sorted =
    lat === undefined
      ? []
      : venues
          .map((v) => ({ ...v, km: distanceKm(lat, lng, v.lat, v.lng) }))
          .sort((a, b) => a.km - b.km);

  return (
    <Container className="py-4 d-flex flex-column gap-3">
      <div>
        <h1>Venues near you</h1>
        <p className="text-muted mb-0">The closest venues come first.</p>
      </div>

      {problem ? (
        <Alert color="warning" className="d-flex justify-content-between align-items-center mb-0">
          <span>{problem}</span>
          <Button color="warning" size="sm" onClick={getLocation}>Try again</Button>
        </Alert>
      ) : (
        <Card>
          <CardBody className="d-flex justify-content-between align-items-center">
            <div>
              <div className="small text-muted"><FaMapMarkerAlt /> Your location</div>
              <div className="fw-semibold">
                {lat === undefined ? 'Finding your location...' : `${lat.toFixed(4)}, ${lng.toFixed(4)}`}
              </div>
            </div>
            {lat !== undefined && <Badge color="success">Location found</Badge>}
          </CardBody>
        </Card>
      )}

      {loading && <div className="text-center"><Spinner color="primary" /></div>}

      {sorted.map((v) => (
        <Card key={v._id}>
          <CardBody className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              {v.image && <img className="thumb" src={v.image} alt={v.name} />}
              <div>
                <div className="fw-semibold fs-5">{v.name}</div>
                <div className="small text-muted">{v.area} · {v.maxGuests} guests · OMR {v.pricePerHour} / hour</div>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="text-primary fw-semibold">{v.km.toFixed(1)} km away</span>
              <Link to={`/venues/${v._id}`} className="btn btn-primary">View Details</Link>
            </div>
          </CardBody>
        </Card>
      ))}
    </Container>
  );
}