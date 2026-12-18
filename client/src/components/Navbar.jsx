import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Navbar as RsNavbar, Nav, NavItem, Form, Input, Container } from 'reactstrap';
import { FaHome, FaMapMarkerAlt, FaCalendarCheck, FaInfoCircle, FaSignOutAlt, FaSearch } from 'react-icons/fa';
<<<<<<< Updated upstream
import { logout } from '../features/authSlice.js';
=======
import { logout } from '../store/slices.js';
>>>>>>> Stashed changes
import Logo from './Logo.jsx';

// Customer navigation bar with a search box.
export default function Navbar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/search?q=' + encodeURIComponent(query.trim()));
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <RsNavbar color="white" light expand="md" className="border-bottom px-3">
      <Container fluid className="px-md-5 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <Logo />
        <Form className="d-flex align-items-center" onSubmit={handleSearch}>
          <FaSearch className="text-muted me-2" />
          <Input className="search-input" type="text" placeholder="Search venues..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </Form>
        <Nav navbar className="flex-row align-items-center gap-3">
          <NavItem><NavLink className="nav-link" to="/" end><FaHome /> Home</NavLink></NavItem>
          <NavItem><NavLink className="nav-link" to="/nearby"><FaMapMarkerAlt /> Nearby</NavLink></NavItem>
          <NavItem><NavLink className="nav-link" to="/my-bookings"><FaCalendarCheck /> My Bookings</NavLink></NavItem>
          <NavItem><NavLink className="nav-link" to="/about"><FaInfoCircle /> About</NavLink></NavItem>
          <NavItem><button className="nav-link btn btn-link" onClick={handleLogout}><FaSignOutAlt /> Logout</button></NavItem>
        </Nav>
      </Container>
    </RsNavbar>
  );
}
