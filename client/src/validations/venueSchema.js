import * as yup from 'yup';

// Checks in the browser. The server checks the same rules again before saving.
export const venueSchema = yup.object({
  name: yup.string().trim().required('Please enter the venue name.'),
  area: yup.string().trim().required('Please enter the area.'),
  address: yup.string().trim().required('Please enter the address.'),
  description: yup.string(),
  image: yup.string().trim().matches(/^(https?:\/\/|\/)/, { message: 'The photo link must start with http://, https:// or /.', excludeEmptyString: true }),
  pricePerHour: yup.number().typeError('Please enter the price.').moreThan(0, 'The price per hour must be more than 0.').required('Please enter the price.'),
  maxGuests: yup.number().typeError('Please enter the maximum guests.').integer('Maximum guests must be a whole number.').min(1, 'Maximum guests must be more than 0.').required('Please enter the maximum guests.'),
  lat: yup.number().typeError('Please enter the latitude.').min(-90, 'Latitude must be between -90 and 90.').max(90, 'Latitude must be between -90 and 90.').required('Please enter the latitude.'),
  lng: yup.number().typeError('Please enter the longitude.').min(-180, 'Longitude must be between -180 and 180.').max(180, 'Longitude must be between -180 and 180.').required('Please enter the longitude.'),
});