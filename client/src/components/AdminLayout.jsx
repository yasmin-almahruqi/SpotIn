import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar, Container, Button } from 'reactstrap';
import { FaSignOutAlt } from 'react-icons/fa';
<<<<<<< Updated upstream
import { logout } from '../features/authSlice.js';
=======
import { logout } from '../store/slices.js';
>>>>>>> Stashed changes
import Logo from './Logo.jsx';

// Wraps every admin page: only an admin can open them.
export default function AdminLayout() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (!user || user.role !== 'admin') return <Navigate to="/admin/login" replace />;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/admin/login');
  };

  return (
    <>
      <Navbar color="white" light className="border-bottom px-3">
        <Container fluid className="px-md-5 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <Logo to="/admin" label="SpotIn Admin" />
          <Button color="link" className="text-decoration-none" onClick={handleLogout}><FaSignOutAlt /> Logout</Button>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}
