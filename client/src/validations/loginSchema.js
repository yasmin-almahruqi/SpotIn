import * as yup from 'yup';

// Used by the customer Login page and the Admin Login page.
export const loginSchema = yup.object({
  email: yup.string().email('Please enter a valid email.').required('Please enter your email.'),
  password: yup.string().required('Please enter your password.'),
});
