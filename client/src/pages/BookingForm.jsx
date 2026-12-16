import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import moment from 'moment';
import { Container, Row, Col, Card, CardBody, Form, FormGroup, Label, Input, FormFeedback, Button } from 'reactstrap';
import { addBooking, updateBooking } from '../store/slices.js';
import { EVENT_TYPES } from '../data/mockData.js';
import { HOURS, fmtHour, todayIso } from '../utils.js';

// One form for two jobs: new booking (/book/:venueId) and edit booking (/bookings/:bookingId/edit).
export default function BookingForm() {
  const { venueId, bookingId } = useParams();
  const venues = useSelector((s) => s.venues.list);
  const bookings = useSelector((s) => s.bookings.list);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const editing = bookings.find((b) => b.id === Number(bookingId)); // undefined when creating
  const venue = venues.find((v) => v.id === Number(editing ? editing.venueId : venueId));

  // Temporary checks in the browser. The server will repeat them (conflict, capacity, price).
  const schema = useMemo(
    () =>
      Yup.object({
        eventType: Yup.string().oneOf(EVENT_TYPES).required(),
        date: Yup.string()
          .required('Please choose the event date.')
          .test('not-past', 'The event date cannot be in the past.', (v) => !v || !moment(v).isBefore(moment(), 'day')),
        startHour: Yup.number().required(),
        endHour: Yup.number()
          .required()
          .moreThan(Yup.ref('startHour'), 'The end time must be after the start time.'),
        guests: Yup.number()
          .typeError('Please enter the number of guests.')
          .integer('Please enter a whole number.')
          .min(1, 'Please enter the number of guests.')
          .max(venue ? venue.maxGuests : 1, `This venue allows up to ${venue ? venue.maxGuests : 0} guests.`)
          .required('Please enter the number of guests.'),
      }),
    [venue]
  );

  const formik = useFormik({
    initialValues: {
      eventType: editing ? editing.eventType : EVENT_TYPES[0],
      date: editing ? editing.date : '',
      startHour: editing ? editing.startHour : 16,
      endHour: editing ? editing.endHour : 20,
      guests: editing ? String(editing.guests) : '',
    },
    validationSchema: schema,
    onSubmit: (v) => {
      const hours = Number(v.endHour) - Number(v.startHour);
      const data = {
        eventType: v.eventType,
        date: v.date,
        startHour: Number(v.startHour),
        endHour: Number(v.endHour),
        guests: Number(v.guests),
        total: hours * venue.pricePerHour,
      };
      if (editing) dispatch(updateBooking({ id: editing.id, ...data }));
      else dispatch(addBooking({ venueId: venue.id, ...data }));
      navigate('/my-bookings');
    },
  });

  if (!venue) {
    return (
      <Container className="py-4">
        <Link to="/">← Back to venues</Link>
        <h1 className="mt-3">Venue not found</h1>
      </Container>
    );
  }

  const hours = Number(formik.values.endHour) - Number(formik.values.startHour);
  const total = hours > 0 ? hours * venue.pricePerHour : 0;
  const bad = (name) => formik.touched[name] && Boolean(formik.errors[name]);

  return (
    <Container className="py-4">
      <Link to={`/venues/${venue.id}`} className="small fw-semibold">← Back to venue details</Link>
      <h1 className="my-3">{editing ? 'Edit Booking' : 'Book a Venue'}</h1>

      <Form onSubmit={formik.handleSubmit} noValidate>
        <Row className="g-4">
          <Col md="8">
            <Card>
              <CardBody>
                <Row>
                  <Col md="6">
                    <FormGroup>
                      <Label for="eventType">Event type</Label>
                      <Input id="eventType" type="select" {...formik.getFieldProps('eventType')}>
                        {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                      </Input>
                    </FormGroup>
                  </Col>
                  <Col md="6">
                    <FormGroup>
                      <Label for="date">Event date</Label>
                      <Input id="date" type="date" min={todayIso()} invalid={bad('date')} {...formik.getFieldProps('date')} />
                      <FormFeedback>{formik.errors.date}</FormFeedback>
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md="6">
                    <FormGroup>
                      <Label for="startHour">Start time</Label>
                      <Input id="startHour" type="select" {...formik.getFieldProps('startHour')}>
                        {HOURS.map((h) => <option key={h} value={h}>{fmtHour(h)}</option>)}
                      </Input>
                    </FormGroup>
                  </Col>
                  <Col md="6">
                    <FormGroup>
                      <Label for="endHour">End time</Label>
                      <Input id="endHour" type="select" invalid={bad('endHour')} {...formik.getFieldProps('endHour')}>
                        {HOURS.map((h) => <option key={h} value={h}>{fmtHour(h)}</option>)}
                      </Input>
                      <FormFeedback>{formik.errors.endHour}</FormFeedback>
                    </FormGroup>
                  </Col>
                </Row>
                <FormGroup>
                  <Label for="guests">Number of guests</Label>
                  <Input id="guests" type="number" min="1" placeholder={`Up to ${venue.maxGuests}`} invalid={bad('guests')} {...formik.getFieldProps('guests')} />
                  <FormFeedback>{formik.errors.guests}</FormFeedback>
                </FormGroup>
              </CardBody>
            </Card>
          </Col>

          <Col md="4">
            <Card>
              <CardBody className="d-flex flex-column gap-3">
                <div className="photo rounded" />
                <h2 className="h5 mb-0">{venue.name}</h2>
                <div>
                  <div className="d-flex justify-content-between small"><span>Price per hour</span><span>OMR {venue.pricePerHour}</span></div>
                  <div className="d-flex justify-content-between small"><span>Hours</span><span>{hours > 0 ? hours : 0}</span></div>
                  <div className="d-flex justify-content-between fw-bold border-top mt-2 pt-2"><span>Total price</span><span className="text-primary">OMR {total}</span></div>
                </div>
                <p className="small text-muted mb-0">Payment is made directly at the venue.</p>
                <Button color="primary" type="submit">{editing ? 'Save Changes' : 'Confirm Booking'}</Button>
                <Link to={editing ? '/my-bookings' : `/venues/${venue.id}`} className="btn btn-light">Back</Link>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Form>
    </Container>
  );
}
