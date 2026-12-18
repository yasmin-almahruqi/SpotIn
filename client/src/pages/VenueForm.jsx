<<<<<<< Updated upstream
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { venueSchema } from '../validations/venueSchema.js';
import { Container, Card, CardBody, Form, FormGroup, Label, Input, Row, Col, Button, Alert } from 'reactstrap';
import { fetchVenues, addVenue, editVenue } from '../features/venueSlice.js';
import { FACILITIES } from '../constants.js';
import TextField from '../components/TextField.jsx';

// One form for two jobs: add a venue (/admin/venues/new) and edit a venue (/admin/venues/:id/edit).
export default function VenueForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const venues = useSelector((s) => s.venue.venues);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (id) dispatch(fetchVenues());
  }, [dispatch, id]);

  const editing = venues.find((v) => v._id === id); // undefined when adding

  const formik = useFormik({
    enableReinitialize: true, // fill the form again when the venue arrives from the server
    initialValues: {
      name: editing ? editing.name : '',
      area: editing ? editing.area : '',
      address: editing ? editing.address : '',
=======
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Container, Card, CardBody, Form, FormGroup, Label, Input, Row, Col, Button } from 'reactstrap';
import { addVenue, updateVenue } from '../store/slices.js';
import { FACILITIES } from '../data/mockData.js';
import TextField from '../components/TextField.jsx';

// Temporary checks in the browser. The server will repeat them before saving.
const schema = Yup.object({
  name: Yup.string().trim().required('Please enter the venue name.'),
  description: Yup.string(),
  pricePerHour: Yup.number().typeError('Please enter the price.').moreThan(0, 'The price per hour must be more than 0.').required('Please enter the price.'),
  maxGuests: Yup.number().typeError('Please enter the maximum guests.').integer('Maximum guests must be a whole number.').min(1, 'Maximum guests must be more than 0.').required('Please enter the maximum guests.'),
  lat: Yup.number().typeError('Please enter the latitude.').min(-90, 'Latitude must be between -90 and 90.').max(90, 'Latitude must be between -90 and 90.').required('Please enter the latitude.'),
  lng: Yup.number().typeError('Please enter the longitude.').min(-180, 'Longitude must be between -180 and 180.').max(180, 'Longitude must be between -180 and 180.').required('Please enter the longitude.'),
});

// One form for two jobs: add a venue (/admin/venues/new) and edit a venue (/admin/venues/:id/edit).
export default function VenueForm() {
  const { id } = useParams();
  const venues = useSelector((s) => s.venues.list);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const editing = venues.find((v) => v.id === Number(id)); // undefined when adding

  const formik = useFormik({
    initialValues: {
      name: editing ? editing.name : '',
>>>>>>> Stashed changes
      description: editing ? editing.description : '',
      pricePerHour: editing ? String(editing.pricePerHour) : '',
      maxGuests: editing ? String(editing.maxGuests) : '',
      lat: editing ? String(editing.lat) : '',
      lng: editing ? String(editing.lng) : '',
      facilities: editing ? editing.facilities : [],
<<<<<<< Updated upstream
      available: editing ? editing.available : true,
    },
    validationSchema: venueSchema,
    onSubmit: (v) => {
      setMessage('');
      const data = {
        name: v.name.trim(),
        area: v.area.trim(),
        address: v.address.trim(),
=======
    },
    validationSchema: schema,
    onSubmit: (v) => {
      const data = {
        name: v.name.trim(),
>>>>>>> Stashed changes
        description: v.description.trim(),
        pricePerHour: Number(v.pricePerHour),
        maxGuests: Number(v.maxGuests),
        lat: Number(v.lat),
        lng: Number(v.lng),
        facilities: v.facilities,
<<<<<<< Updated upstream
        available: v.available,
      };
      const action = editing ? editVenue({ id: editing._id, data }) : addVenue(data);
      dispatch(action).then((res) => {
        if (res.error) setMessage(res.payload); // the server refused the data
        else navigate('/admin');
      });
=======
      };
      if (editing) dispatch(updateVenue({ id: editing.id, ...data }));
      else dispatch(addVenue(data));
      navigate('/admin');
>>>>>>> Stashed changes
    },
  });

  const toggleFacility = (f) => {
    const list = formik.values.facilities;
    formik.setFieldValue('facilities', list.includes(f) ? list.filter((x) => x !== f) : [...list, f]);
  };

  return (
    <Container className="py-4">
      <Link to="/admin" className="small fw-semibold">← Back to dashboard</Link>
      <h1 className="my-3">{editing ? 'Edit Venue' : 'Add Venue'}</h1>
      <Card>
        <CardBody>
<<<<<<< Updated upstream
          {message && <Alert color="danger">{message}</Alert>}
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="name" label="Venue name" placeholder="e.g. Al Bustan Grand Hall" />
            <Row>
              <Col md="6"><TextField formik={formik} name="area" label="Area" placeholder="e.g. Qurum" /></Col>
              <Col md="6"><TextField formik={formik} name="address" label="Address" placeholder="e.g. Qurum, Muscat" /></Col>
            </Row>
=======
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="name" label="Venue name" placeholder="e.g. Al Bustan Grand Hall" />
>>>>>>> Stashed changes
            <FormGroup>
              <Label for="description">Description</Label>
              <Input id="description" type="textarea" rows="4" placeholder="Describe the venue, its features and ideal events..." {...formik.getFieldProps('description')} />
            </FormGroup>
            <Row>
              <Col md="6"><TextField formik={formik} name="pricePerHour" label="Price per hour (OMR)" type="number" min="0" placeholder="e.g. 150" /></Col>
              <Col md="6"><TextField formik={formik} name="maxGuests" label="Maximum guests" type="number" min="1" placeholder="e.g. 300" /></Col>
            </Row>
            <Row>
              <Col md="6"><TextField formik={formik} name="lat" label="Latitude" type="number" step="any" placeholder="e.g. 23.5880" /></Col>
              <Col md="6"><TextField formik={formik} name="lng" label="Longitude" type="number" step="any" placeholder="e.g. 58.3829" /></Col>
            </Row>
            <FormGroup tag="fieldset">
              <legend className="fs-6">Facilities</legend>
              <div className="d-flex gap-4 flex-wrap">
                {FACILITIES.map((f) => (
                  <FormGroup check key={f}>
                    <Input id={'fac-' + f} type="checkbox" checked={formik.values.facilities.includes(f)} onChange={() => toggleFacility(f)} />
                    <Label check for={'fac-' + f}>{f}</Label>
                  </FormGroup>
                ))}
              </div>
            </FormGroup>
<<<<<<< Updated upstream
            <FormGroup check className="mb-3">
              <Input id="available" type="checkbox" checked={formik.values.available} onChange={() => formik.setFieldValue('available', !formik.values.available)} />
              <Label check for="available">Available for booking</Label>
            </FormGroup>
=======
>>>>>>> Stashed changes
            <div className="d-flex gap-2">
              <Button color="primary" type="submit">Save Venue</Button>
              <Link to="/admin" className="btn btn-light">Cancel</Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
}
