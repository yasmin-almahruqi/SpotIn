import * as yup from 'yup';
import moment from 'moment';
import { EVENT_TYPES } from '../constants.js';

// Checks in the browser. The server checks them again, and also checks the venue capacity
// (maximum guests) and that the time is not already booked.
export const bookingSchema = yup.object({
  eventType: yup.string().oneOf(EVENT_TYPES).required(),
  date: yup
    .string()
    .required('Please choose the event date.')
    .test('not-past', 'The event date cannot be in the past.', (v) => !v || !moment(v).isBefore(moment(), 'day')),
  startHour: yup.number().required(),
  endHour: yup.number().required().moreThan(yup.ref('startHour'), 'The end time must be after the start time.'),
  guests: yup
    .number()
    .typeError('Please enter the number of guests.')
    .integer('Please enter a whole number.')
    .min(1, 'Please enter the number of guests.')
    .required('Please enter the number of guests.'),
});
