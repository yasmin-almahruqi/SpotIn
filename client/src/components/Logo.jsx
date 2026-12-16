import { Link } from 'react-router-dom';
import { FaMapMarkerAlt } from 'react-icons/fa';

export default function Logo({ to = '/', label = 'SpotIn' }) {
  return (
    <Link to={to} className="logo">
      <FaMapMarkerAlt /> {label}
    </Link>
  );
}
