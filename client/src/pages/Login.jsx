<<<<<<< Updated upstream
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { loginSchema } from '../validations/loginSchema.js';
import { Card, CardBody, Form, Button, Alert } from 'reactstrap';
import { loginUser, clearAuthError } from '../features/authSlice.js';
import Logo from '../components/Logo.jsx';
import TextField from '../components/TextField.jsx';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  // Hide an old error message when the page opens.
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      // The server checks the email and password. If they are wrong, the error shows above the form.
      dispatch(loginUser(values)).then((res) => {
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
  email: Yup.string().email('Please enter a valid email.').required('Please enter your email.'),
  password: Yup.string().required('Please enter your password.'),
});

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: schema,
    onSubmit: (values) => {
      // Temporary: any email and password works. This will call the backend login API later.
      dispatch(login({ name: values.email.split('@')[0], role: 'customer' }));
      navigate('/');
>>>>>>> Stashed changes
    },
  });

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-2 p-3">
      <Logo />
      <h1 className="h3">Welcome back</h1>
      <p className="text-muted">Log in to find and book venues</p>
      <Card className="auth-box w-100">
        <CardBody>
<<<<<<< Updated upstream
          {error && <Alert color="danger">{error}</Alert>}
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="Enter your password" />
            <Button color="primary" type="submit" className="w-100" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
=======
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="Enter your password" />
            <Button color="primary" type="submit" block className="w-100">Login</Button>
>>>>>>> Stashed changes
            <div className="text-center small mt-3">
              Don’t have an account? <Link to="/register"><b>Register</b></Link>
            </div>
            <div className="text-center small mt-2">
              <Link to="/admin/login"><b>Admin login</b></Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
