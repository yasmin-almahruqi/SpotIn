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
    },
  });

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-2 p-3">
      <Logo />
      <h1 className="h3">Welcome back</h1>
      <p className="text-muted">Log in to find and book venues</p>
      <Card className="auth-box w-100">
        <CardBody>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <TextField formik={formik} name="email" label="Email" type="email" placeholder="you@example.com" />
            <TextField formik={formik} name="password" label="Password" type="password" placeholder="Enter your password" />
            <Button color="primary" type="submit" block className="w-100">Login</Button>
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
