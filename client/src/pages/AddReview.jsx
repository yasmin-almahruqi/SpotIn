<<<<<<< Updated upstream
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { reviewSchema } from '../validations/reviewSchema.js';
import { Container, Card, CardBody, Form, FormGroup, Label, Input, FormFeedback, Button, Alert, Spinner } from 'reactstrap';
import { fetchVenues } from '../features/venueSlice.js';
import { fetchBookings } from '../features/bookingSlice.js';
import { addReview } from '../features/reviewSlice.js';
=======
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
>>>>>>> Stashed changes

// A customer can review a venue only from a completed booking (opened from My Bookings).
export default function AddReview() {
  const { bookingId } = useParams();
<<<<<<< Updated upstream
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const bookings = useSelector((s) => s.booking.bookings);
  const loading = useSelector((s) => s.booking.loading);
  const venues = useSelector((s) => s.venue.venues);
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchBookings(user._id));
    dispatch(fetchVenues());
  }, [dispatch, user._id]);

  const booking = bookings.find((b) => b._id === bookingId);
  const venue = booking && venues.find((v) => v._id === booking.venueId);

  const formik = useFormik({
    initialValues: { stars: 5, text: '', recommend: true },
    validationSchema: reviewSchema,
    onSubmit: (v) => {
      setMessage('');
      const newReview = {
        venueId: venue._id,
        userId: user._id,
        bookingId: booking._id,
        name: user.name,
        stars: Number(v.stars),
        text: v.text.trim(),
        recommend: v.recommend,
      };
      // The server checks the booking again and refuses a second review for the same booking.
      dispatch(addReview(newReview)).then((res) => {
        if (res.error) setMessage(res.payload);
        else navigate(`/venues/${venue._id}`);
      });
    },
  });

  if (!booking || !venue || booking.status !== 'Completed') {
=======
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
>>>>>>> Stashed changes
    return (
      <Container className="py-4">
        <Link to="/my-bookings" className="small fw-semibold">← Back to my bookings</Link>
        <h1 className="mt-3">Write a Review</h1>
<<<<<<< Updated upstream
        {loading ? (
          <div className="text-center"><Spinner color="primary" /></div>
        ) : (
          <p className="text-muted">You can write a review after your booking is completed.</p>
        )}
=======
        <p className="text-muted">You can write a review after your booking is completed.</p>
>>>>>>> Stashed changes
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Link to="/my-bookings" className="small fw-semibold">← Back to my bookings</Link>
      <h1 className="my-3">Write a Review</h1>
      <Card style={{ maxWidth: 640 }}>
        <CardBody>
<<<<<<< Updated upstream
          {message && <Alert color="danger">{message}</Alert>}
=======
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
            <FormGroup check className="mb-3">
              <Input id="recommend" type="checkbox" checked={formik.values.recommend} onChange={() => formik.setFieldValue('recommend', !formik.values.recommend)} />
              <Label check for="recommend">I recommend this venue</Label>
            </FormGroup>
=======
>>>>>>> Stashed changes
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
