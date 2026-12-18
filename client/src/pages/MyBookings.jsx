<<<<<<< Updated upstream
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button, Spinner, Alert } from 'reactstrap';
import { fetchVenues } from '../features/venueSlice.js';
import { fetchBookings, cancelBooking } from '../features/bookingSlice.js';
import { fmtDate, fmtHour } from '../utils.js';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function MyBookings() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const bookings = useSelector((s) => s.booking.bookings);
  const loading = useSelector((s) => s.booking.loading);
  const venues = useSelector((s) => s.venue.venues);
  const [cancelId, setCancelId] = useState(null);
  const [message, setMessage] = useState('');

  // Load only the bookings of the logged-in customer, and the venues for their names.
  useEffect(() => {
    dispatch(fetchBookings(user._id));
    dispatch(fetchVenues());
  }, [dispatch, user._id]);

  const venueName = (id) => {
    const v = venues.find((x) => x._id === id);
    return v ? v.name : 'Venue removed';
  };

  // Cancel, then load the table again.
  const confirmCancel = () => {
    setMessage('');
    dispatch(cancelBooking(cancelId)).then((res) => {
      if (res.error) setMessage(res.payload);
      dispatch(fetchBookings(user._id));
    });
=======
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button } from 'reactstrap';
import { cancelBooking } from '../store/slices.js';
import { fmtDate, fmtHour, bookingStatus } from '../utils.js';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function MyBookings() {
  const bookings = useSelector((s) => s.bookings.list);
  const venues = useSelector((s) => s.venues.list);
  const dispatch = useDispatch();
  const [cancelId, setCancelId] = useState(null);

  const venueName = (id) => {
    const v = venues.find((x) => x.id === id);
    return v ? v.name : 'Unknown venue';
  };

  const confirmCancel = () => {
    dispatch(cancelBooking(cancelId));
>>>>>>> Stashed changes
    setCancelId(null);
  };

  return (
    <Container className="py-4">
      <h1>My Bookings</h1>
      <p className="text-muted">See, change or cancel your bookings.</p>
<<<<<<< Updated upstream
      {message && <Alert color="danger">{message}</Alert>}
      {loading && <div className="text-center"><Spinner color="primary" /></div>}
=======
>>>>>>> Stashed changes

      <Table bordered hover responsive className="bg-white align-middle">
        <thead className="table-light">
          <tr>
            <th>Venue</th><th>Date</th><th>Time</th><th>Guests</th><th>Total</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
<<<<<<< Updated upstream
          {!loading && bookings.length === 0 && (
            <tr><td colSpan="7" className="text-muted">You have no bookings yet.</td></tr>
          )}
          {bookings.map((b) => (
            <tr key={b._id}>
              <td className="fw-semibold">{venueName(b.venueId)}</td>
              <td>{fmtDate(b.date)}</td>
              <td>{fmtHour(b.startHour)} - {fmtHour(b.endHour)}</td>
              <td>{b.guests}</td>
              <td>OMR {b.total}</td>
              {/* The status (Upcoming / Completed / Cancelled) is worked out by the server */}
              <td className={'status-' + b.status.toLowerCase()}>{b.status}</td>
              <td>
                <div className="d-flex gap-2">
                  {b.status === 'Upcoming' && (
                    <>
                      <Link to={`/bookings/${b._id}/edit`} className="btn btn-outline-primary btn-sm">Edit</Link>
                      <Button color="danger" outline size="sm" onClick={() => setCancelId(b._id)}>Cancel</Button>
                    </>
                  )}
                  {b.status === 'Completed' && (
                    <Link to={`/review/${b._id}`} className="btn btn-outline-primary btn-sm">Review</Link>
                  )}
                </div>
              </td>
            </tr>
          ))}
=======
          {bookings.length === 0 && (
            <tr><td colSpan="7" className="text-muted">You have no bookings yet.</td></tr>
          )}
          {bookings.map((b) => {
            const status = bookingStatus(b);
            return (
              <tr key={b.id}>
                <td className="fw-semibold">{venueName(b.venueId)}</td>
                <td>{fmtDate(b.date)}</td>
                <td>{fmtHour(b.startHour)} - {fmtHour(b.endHour)}</td>
                <td>{b.guests}</td>
                <td>OMR {b.total}</td>
                <td className={'status-' + status.toLowerCase()}>{status}</td>
                <td>
                  <div className="d-flex gap-2">
                    {status === 'Upcoming' && (
                      <>
                        <Link to={`/bookings/${b.id}/edit`} className="btn btn-outline-primary btn-sm">Edit</Link>
                        <Button color="danger" outline size="sm" onClick={() => setCancelId(b.id)}>Cancel</Button>
                      </>
                    )}
                    {status === 'Completed' && (
                      <Link to={`/review/${b.id}`} className="btn btn-outline-primary btn-sm">Review</Link>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
>>>>>>> Stashed changes
        </tbody>
      </Table>

      {cancelId && (
        <ConfirmModal title="Cancel this booking?" yesLabel="Yes, cancel" onYes={confirmCancel} onNo={() => setCancelId(null)} />
      )}
    </Container>
  );
}
