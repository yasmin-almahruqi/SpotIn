import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerLayout from './components/CustomerLayout.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Home from './pages/Home.jsx';
import Nearby from './pages/Nearby.jsx';
import VenueDetails from './pages/VenueDetails.jsx';
import BookingForm from './pages/BookingForm.jsx';
import MyBookings from './pages/MyBookings.jsx';
import AddReview from './pages/AddReview.jsx';
import About from './pages/About.jsx';
import SearchResults from './pages/SearchResults.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import VenueForm from './pages/VenueForm.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public screens */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Customer screens (need a customer login) */}
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nearby" element={<Nearby />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/venues/:id" element={<VenueDetails />} />
        <Route path="/book/:venueId" element={<BookingForm />} />
        <Route path="/bookings/:bookingId/edit" element={<BookingForm />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/review/:bookingId" element={<AddReview />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* Admin screens (need an admin login) */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/venues/new" element={<VenueForm />} />
        <Route path="/admin/venues/:id/edit" element={<VenueForm />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
