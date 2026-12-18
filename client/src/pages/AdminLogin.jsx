<<<<<<< Updated upstream
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import { loginSchema } from '../validations/loginSchema.js';
import { Card, CardBody, Form, Button, Alert } from 'reactstrap';
import { loginAdmin, clearAuthError } from '../features/authSlice.js';
import Logo from '../components/Logo.jsx';
import TextField from '../components/TextField.jsx';

export default function AdminLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      // The server checks the password and that this account is an admin.
      dispatch(loginAdmin(values)).then((res) => {
        if (!res.error) navigate('/admin');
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
  email: Yup.string().email('Please enter a valid email.').required('Please enter the admin email.'),
  password: Yup.string().required('Please enter the password.'),
});

export default function AdminLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: schema,
    onSubmit: () => {
      // Temporary: the backend will check the password and the admin role later.
      dispatch(login({ name: 'Admin', role: 'admin' }));
      navigate('/admin');
>>>>>>> Stashed changes
    },
  });

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-2 p-3">
      <Logo />
      <h1 className="h3">Admin login</h1>
      <p className="text-muted">For venue managers only</p>
      <Card className="auth-box w-100">
        <CardBody>
<<<<<<< Updated upstream
          {error && <Alert color="danger">{error}</Alert>}
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="email" label="Admin email" type="email" placeholder="admin@spotin.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="Enter your password" />
            <Button color="primary" type="submit" className="w-100" disabled={loading}>
              {loading ? 'Logging in...' : 'Login as Admin'}
            </Button>
=======
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="email" label="Admin email" type="email" placeholder="admin@spotin.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="Enter your password" />
            <Button color="primary" type="submit" className="w-100">Login as Admin</Button>
>>>>>>> Stashed changes
            <div className="text-center small mt-3">
              <Link to="/login"><b>Back to customer login</b></Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
