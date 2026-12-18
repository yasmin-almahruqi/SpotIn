<<<<<<< Updated upstream
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button, Spinner, Alert, Badge } from 'reactstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { fetchVenues, removeVenue } from '../features/venueSlice.js';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const venues = useSelector((s) => s.venue.venues);
  const loading = useSelector((s) => s.venue.loading);
  const [deleteId, setDeleteId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchVenues());
  }, [dispatch]);

  // Delete, then load the table again. The server refuses a venue that still has upcoming bookings.
  const confirmDelete = () => {
    setMessage('');
    dispatch(removeVenue(deleteId)).then((res) => {
      if (res.error) setMessage(res.payload);
      dispatch(fetchVenues());
    });
=======
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Table, Button } from 'reactstrap';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { deleteVenue } from '../store/slices.js';
import ConfirmModal from '../components/ConfirmModal.jsx';

export default function AdminDashboard() {
  const venues = useSelector((s) => s.venues.list);
  const dispatch = useDispatch();
  const [deleteId, setDeleteId] = useState(null);

  const confirmDelete = () => {
    dispatch(deleteVenue(deleteId));
>>>>>>> Stashed changes
    setDeleteId(null);
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Manage Venues</h1>
        <Link to="/admin/venues/new" className="btn btn-primary"><FaPlus /> Add New Venue</Link>
      </div>

<<<<<<< Updated upstream
      {message && <Alert color="danger">{message}</Alert>}
      {loading && <div className="text-center"><Spinner color="primary" /></div>}

      <Table bordered hover responsive className="bg-white align-middle">
        <thead className="table-light">
          <tr><th>Venue</th><th>Location</th><th>Price / hour</th><th>Max guests</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {venues.map((v) => (
            <tr key={v._id}>
=======
      <Table bordered hover responsive className="bg-white align-middle">
        <thead className="table-light">
          <tr><th>Venue</th><th>Location</th><th>Price / hour</th><th>Max guests</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {venues.map((v) => (
            <tr key={v.id}>
>>>>>>> Stashed changes
              <td className="fw-semibold">{v.name}</td>
              <td>{v.address}</td>
              <td>OMR {v.pricePerHour}</td>
              <td>{v.maxGuests}</td>
<<<<<<< Updated upstream
              <td>{v.available ? <Badge color="success">Available</Badge> : <Badge color="secondary">Hidden</Badge>}</td>
              <td>
                <div className="d-flex gap-2">
                  <Link to={`/admin/venues/${v._id}/edit`} className="btn btn-outline-primary btn-sm"><FaEdit /> Edit</Link>
                  <Button color="danger" size="sm" onClick={() => setDeleteId(v._id)}><FaTrash /> Delete</Button>
=======
              <td>
                <div className="d-flex gap-2">
                  <Link to={`/admin/venues/${v.id}/edit`} className="btn btn-outline-primary btn-sm"><FaEdit /> Edit</Link>
                  <Button color="danger" size="sm" onClick={() => setDeleteId(v.id)}><FaTrash /> Delete</Button>
>>>>>>> Stashed changes
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {deleteId && (
        <ConfirmModal title="Delete this venue?" yesLabel="Yes, delete" onYes={confirmDelete} onNo={() => setDeleteId(null)} />
      )}
    </Container>
  );
}
