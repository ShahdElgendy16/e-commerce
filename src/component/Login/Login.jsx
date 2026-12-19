import React, { useContext, useState } from 'react'
import img1 from '../../assets/overlay-bg.jpg'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { Usercontext } from '../../context/Usercontext';

export default function Login() {
  const { setIsLogin } = useContext(Usercontext);
  const [isloading, setIsloading] = useState(false);
  const [apiError, setApiError] = useState('');
  let navigate = useNavigate();

  async function handlelogin(formsData) {
    setIsloading(true);
    setApiError('');
    const payload = { email: formsData.email.trim().toLowerCase(), password: formsData.password };
    try {
      const response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', payload, { timeout: 20000 });
      if (response.data.message === 'success') {
        setIsLogin(response.data.token);
        localStorage.setItem('user token', response.data.token);
        navigate('/');
      } else {
        setApiError(response.data.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      const data = error?.response?.data;
      setApiError(
        data?.message || data?.errors?.msg ||
        (error?.code === 'ECONNABORTED'
          ? 'The server took too long to respond. Please check your connection and try again.'
          : 'Could not reach the server. Check your connection and try again.')
      );
    } finally {
      setIsloading(false);
    }
  }

  let validationSchema = Yup.object({
    email: Yup.string().trim().required('Email is required').email('Enter a valid email address'),
    password: Yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
  })

  let formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: handlelogin
  })

  const fieldError = (field) => formik.errors[field] && formik.touched[field]
    ? <div className='alert alert-danger py-2 mt-2' role='alert'>{formik.errors[field]}</div> : null;

  return (
    <div className="d-flex flex-column flex-md-row align-items-stretch" style={{ minHeight: '100vh' }}>
      <div className="col-md-6 d-flex align-items-center justify-content-center p-4">
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <h1 className="fw-bold mb-4 text-center">Login Now</h1>
          {apiError ? <div className="alert alert-danger" role="alert">{apiError}</div> : null}
          <form onSubmit={formik.handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email:</label>
              <input autoComplete="email" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} type="email" id="email" name="email" className="form-control" />
              {fieldError('email')}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password:</label>
              <input autoComplete="current-password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} type="password" id="password" name="password" className="form-control" />
              {fieldError('password')}
            </div>
            <div className="form-check mb-3">
              <input type="checkbox" className="form-check-input" id="remember" />
              <label className="form-check-label" htmlFor="remember">Remember me</label>
            </div>
            <button disabled={isloading} type="submit" className="btn btn-primary w-100">
              {isloading ? <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Logging in...</> : 'Login'}
            </button>
          </form>
        </div>
      </div>
      <div className="col-md-6 d-none d-md-block" style={{ backgroundImage: `url(${img1})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
    </div>
  )
}
