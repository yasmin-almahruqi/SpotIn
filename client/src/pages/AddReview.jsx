import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Container, Card, CardBody, Form, FormGroup, Label, Input, FormFeedback, Button } from 'reactstrap';
import { addReview } from '../store/slices.js';
import { bookingStatus } from '../utils.js';

const schema = Yup.object({
  stars: Yup.number().min(1).max(5).required(),
  text: Yup.string().trim().required('Please write your review.'),
});

// A customer can review a venue only from a completed booking (opened from My Bookings).
export default function AddReview() {
  const { bookingId } = useParams();
  const bookings = useSelector((s) => s.bookings.list);
  const venues = useSelector((s) => s.venues.list);
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const booking = bookings.find((b) => b.id === Number(bookingId));
  const venue = booking && venues.find((v) => v.id === booking.venueId);

  const formik = useFormik({
    initialValues: { stars: 5, text: '' },
    validationSchema: schema,
    onSubmit: (v) => {
      // Temporary: the backend will validate and save the review later.
      dispatch(addReview({ venueId: venue.id, name: user.name, stars: Number(v.stars), text: v.text.trim() }));
      navigate('/my-bookings');
    },
  });

  if (!booking || !venue || bookingStatus(booking) !== 'Completed') {
    return (
      <Container className="py-4">
        <Link to="/my-bookings" className="small fw-semibold">← Back to my bookings</Link>
        <h1 className="mt-3">Write a Review</h1>
        <p className="text-muted">You can write a review after your booking is completed.</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Link to="/my-bookings" className="small fw-semibold">← Back to my bookings</Link>
      <h1 className="my-3">Write a Review</h1>
      <Card style={{ maxWidth: 640 }}>
        <CardBody>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <h2 className="h5">{venue.name}</h2>
            <FormGroup tag="fieldset">
              <legend className="fs-6">Your rating (1 to 5)</legend>
              <div className="d-flex gap-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <FormGroup check key={n}>
                    <Input id={'star' + n} type="radio" name="stars" checked={Number(formik.values.stars) === n} onChange={() => formik.setFieldValue('stars', n)} />
                    <Label check for={'star' + n}>{n}</Label>
                  </FormGroup>
                ))}
              </div>
            </FormGroup>
            <FormGroup>
              <Label for="text">Your review</Label>
              <Input id="text" type="textarea" rows="4" placeholder="Tell others about your experience..." invalid={formik.touched.text && Boolean(formik.errors.text)} {...formik.getFieldProps('text')} />
              <FormFeedback>{formik.errors.text}</FormFeedback>
            </FormGroup>
            <div className="d-flex gap-2">
              <Button color="primary" type="submit">Submit Review</Button>
              <Link to="/my-bookings" className="btn btn-light">Cancel</Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
}
