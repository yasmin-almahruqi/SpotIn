import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup.string().trim().required('Please enter your full name.'),
  email: yup.string().email('Please enter a valid email.').required('Please enter your email.'),
  password: yup.string().min(8, 'Password must be at least 8 characters.').required('Please enter a password.'),
});
