<<<<<<< Updated upstream
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { registerSchema } from '../validations/registerSchema.js';
import { Card, CardBody, Form, Button, Alert } from 'reactstrap';
import { registerUser, clearAuthError } from '../features/authSlice.js';
import Logo from '../components/Logo.jsx';
import TextField from '../components/TextField.jsx';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: registerSchema,
    onSubmit: (values) => {
      // The server checks the data again and refuses an email that is already registered.
      dispatch(registerUser({ ...values, name: values.name.trim() })).then((res) => {
        if (!res.error) navigate('/');
      });
=======
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Card, CardBody, Form, Button } from 'reactstrap';
import { login } from '../store/slices.js';
import Logo from '../components/Logo.jsx';
import TextField from '../components/TextField.jsx';

const schema = Yup.object({
  name: Yup.string().trim().required('Please enter your full name.'),
  email: Yup.string().email('Please enter a valid email.').required('Please enter your email.'),
  password: Yup.string().min(8, 'Password must be at least 8 characters.').required('Please enter a password.'),
});

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: schema,
    onSubmit: (values) => {
      // Temporary: the backend will check the data and create the account later.
      dispatch(login({ name: values.name.trim(), role: 'customer' }));
      navigate('/');
>>>>>>> Stashed changes
    },
  });

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-2 p-3">
      <Logo />
      <h1 className="h3">Create your account</h1>
      <p className="text-muted">Register to start booking venues</p>
      <Card className="auth-box w-100">
        <CardBody>
<<<<<<< Updated upstream
          {error && <Alert color="danger">{error}</Alert>}
=======
>>>>>>> Stashed changes
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="name" label="Full name" placeholder="e.g. Ahmed Al-Balushi" />
            <TextField formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="At least 8 characters" />
<<<<<<< Updated upstream
            <Button color="primary" type="submit" className="w-100" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
=======
            <Button color="primary" type="submit" className="w-100">Create Account</Button>
>>>>>>> Stashed changes
            <div className="text-center small mt-3">
              Already have an account? <Link to="/login"><b>Login</b></Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
