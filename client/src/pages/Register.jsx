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
    },
  });

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-2 p-3">
      <Logo />
      <h1 className="h3">Create your account</h1>
      <p className="text-muted">Register to start booking venues</p>
      <Card className="auth-box w-100">
        <CardBody>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="name" label="Full name" placeholder="e.g. Ahmed Al-Balushi" />
            <TextField formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="At least 8 characters" />
            <Button color="primary" type="submit" className="w-100">Create Account</Button>
            <div className="text-center small mt-3">
              Already have an account? <Link to="/login"><b>Login</b></Link>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
