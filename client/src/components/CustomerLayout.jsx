import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './Navbar.jsx';

// Wraps every customer page: shows the navbar and blocks users who are not logged in as customers.
export default function CustomerLayout() {
  const user = useSelector((s) => s.auth.user);
  if (!user || user.role !== 'customer') return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
