import { Link } from 'react-router-dom';
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';
import { FaStar } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// The pin (pointer) image for the map
const pin = L.icon({ iconUrl: markerIcon, shadowUrl: markerShadow, iconSize: [25, 41], iconAnchor: [12, 41] });

// avgRating comes from the server (worked out from the reviews collection). It is null when there are no reviews.
export default function VenueCard({ venue }) {
  return (
    <Card className="h-100 overflow-hidden">
      {venue.image ? <img className="photo" src={venue.image} alt={venue.name} /> : <div className="photo" />}
      <CardBody className="d-flex flex-column gap-1">
        <div className="d-flex justify-content-between gap-2">
          <div>
            <CardTitle tag="h5" className="mb-0">{venue.name}</CardTitle>
            <CardText className="text-muted small mb-1">{venue.area} · {venue.maxGuests} guests</CardText>
            <CardText>
              OMR {venue.pricePerHour} / hour{' '}
              {venue.avgRating && <span className="ms-2"><FaStar className="stars" /> {venue.avgRating.toFixed(1)}</span>}
            </CardText>
          </div>

          {/* Small map on the right with a pin. The pin shows the area name (for example Seeb). */}
          {venue.lat && venue.lng && (
            <MapContainer className="card-map" center={[venue.lat, venue.lng]} zoom={13}
              zoomControl={false} scrollWheelZoom={false} attributionControl={false}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[venue.lat, venue.lng]} icon={pin}>
                <Tooltip direction="top" offset={[0, -41]} permanent>{venue.area}</Tooltip>
              </Marker>
            </MapContainer>
          )}
        </div>
        <Link to={`/venues/${venue._id}`} className="btn btn-primary mt-auto">View Details</Link>
      </CardBody>
    </Card>
  );
}
