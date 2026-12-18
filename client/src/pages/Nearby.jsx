import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< Updated upstream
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
          .filter((v) => v.available)
          .map((v) => ({ ...v, km: distanceKm(lat, lng, v.lat, v.lng) }))
          .sort((a, b) => a.km - b.km);
=======
import { useSelector } from 'react-redux';
import { Container, Card, CardBody, Badge } from 'reactstrap';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { distanceKm } from '../utils.js';

// Used only when the browser cannot give us the real location (central Muscat).
const DEFAULT_LOCATION = { lat: 23.588, lng: 58.3829 };

export default function Nearby() {
  const venues = useSelector((s) => s.venues.list);
  const [location, setLocation] = useState(null);
  const [usingDefault, setUsingDefault] = useState(false);

  useEffect(() => {
    // Location-Based Service: ask the browser for the user's real position.
    if (!navigator.geolocation) {
      setLocation(DEFAULT_LOCATION);
      setUsingDefault(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {
        setLocation(DEFAULT_LOCATION);
        setUsingDefault(true);
      }
    );
  }, []);

  const sorted = location
    ? venues
        .map((v) => ({ ...v, km: distanceKm(location.lat, location.lng, v.lat, v.lng) }))
        .sort((a, b) => a.km - b.km)
    : [];
>>>>>>> Stashed changes

  return (
    <Container className="py-4 d-flex flex-column gap-3">
      <div>
        <h1>Venues near you</h1>
        <p className="text-muted mb-0">The closest venues come first.</p>
      </div>

<<<<<<< Updated upstream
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
=======
      <Card>
        <CardBody className="d-flex justify-content-between align-items-center">
          <div>
            <div className="small text-muted"><FaMapMarkerAlt /> Your location</div>
            <div className="fw-semibold">
              {!location ? 'Finding your location...' : `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
            </div>
          </div>
          {location && (
            <Badge color={usingDefault ? 'secondary' : 'success'}>
              {usingDefault ? 'Location blocked - showing Muscat' : 'Location found'}
            </Badge>
          )}
        </CardBody>
      </Card>

      {sorted.map((v) => (
        <Card key={v.id}>
>>>>>>> Stashed changes
          <CardBody className="d-flex justify-content-between align-items-center">
            <div>
              <div className="fw-semibold fs-5">{v.name}</div>
              <div className="small text-muted">{v.area} · {v.maxGuests} guests · OMR {v.pricePerHour} / hour</div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="text-primary fw-semibold">{v.km.toFixed(1)} km away</span>
<<<<<<< Updated upstream
              <Link to={`/venues/${v._id}`} className="btn btn-primary">View Details</Link>
=======
              <Link to={`/venues/${v.id}`} className="btn btn-primary">View Details</Link>
>>>>>>> Stashed changes
            </div>
          </CardBody>
        </Card>
      ))}
    </Container>
  );
}
