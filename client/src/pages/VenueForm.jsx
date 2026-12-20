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
      description: editing ? editing.description : '',
      pricePerHour: editing ? String(editing.pricePerHour) : '',
      maxGuests: editing ? String(editing.maxGuests) : '',
      lat: editing ? String(editing.lat) : '',
      lng: editing ? String(editing.lng) : '',
      facilities: editing ? editing.facilities : [],
      decoration: editing ? editing.decoration : false,
      image: editing ? editing.image || '' : '',
    },
    validationSchema: venueSchema,
    onSubmit: (v) => {
      setMessage('');
      const data = {
        name: v.name.trim(),
        area: v.area.trim(),
        address: v.address.trim(),
        description: v.description.trim(),
        pricePerHour: Number(v.pricePerHour),
        maxGuests: Number(v.maxGuests),
        lat: Number(v.lat),
        lng: Number(v.lng),
        facilities: v.facilities,
        decoration: v.decoration,
        image: v.image.trim(),
      };
      const action = editing ? editVenue({ id: editing._id, data }) : addVenue(data);
      dispatch(action).then((res) => {
        if (res.error) setMessage(res.payload); // the server refused the data
        else navigate('/admin');
      });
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
          {message && <Alert color="danger">{message}</Alert>}
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="name" label="Venue name" placeholder="e.g. Al Bustan Grand Hall" />
            <Row>
              <Col md="6"><TextField formik={formik} name="area" label="Area" placeholder="e.g. Qurum" /></Col>
              <Col md="6"><TextField formik={formik} name="address" label="Address" placeholder="e.g. Qurum, Muscat" /></Col>
            </Row>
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
            <FormGroup check className="mb-3">
              <Input id="decoration" type="checkbox" checked={formik.values.decoration} onChange={() => formik.setFieldValue('decoration', !formik.values.decoration)} />
              <Label check for="decoration">Decoration service included</Label>
            </FormGroup>
            <TextField formik={formik} name="image" label="Photo link" placeholder="https://images.unsplash.com/..." />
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
