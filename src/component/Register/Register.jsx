import React, { useContext, useState } from 'react'
import img1 from '../../assets/overlay-bg.jpg'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { Usercontext } from '../../context/Usercontext';

function normalizePhone(value) {
  let phone = String(value || '').replace(/[\s-]/g, '');
  if (phone.startsWith('+20')) phone = '0' + phone.slice(3);
  if (phone.startsWith('0020')) phone = '0' + phone.slice(4);
  return phone;
}

export default function Register() {
  const { setIsLogin } = useContext(Usercontext);
  const [isloading, setIsloading] = useState(false);
  const [apiError, setApiError] = useState('');
  let navigate = useNavigate();

  async function handleRegister(formsData) {
    setIsloading(true);
    setApiError('');
    const payload = {
      name: formsData.name.trim(),
      email: formsData.email.trim().toLowerCase(),
      password: formsData.password,
      rePassword: formsData.rePassword,
      phone: normalizePhone(formsData.phone),
    };
    try {
      const response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', payload, { timeout: 20000 });
      if (response.data.message === 'success') {
        setIsLogin(response.data.token);
        localStorage.setItem('user token', response.data.token);
        navigate('/login');
      } else {
        setApiError(response.data.message || 'Registration failed. Please try again.');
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
    name: Yup.string().trim().required('Name is required').min(3, 'Name must be at least 3 characters').max(50, 'Name must be at most 50 characters'),
    email: Yup.string().trim().required('Email is required').email('Enter a valid email address'),
    password: Yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
    rePassword: Yup.string().required('Confirm password is required').oneOf([Yup.ref('password')], 'Password and confirm password do not match'),
    phone: Yup.string().required('Phone is required').test('egyptian-phone', 'Enter a valid Egyptian phone number, e.g. 01012345678 or +201012345678', (value) => /^01[1250][0-9]{8}$/.test(normalizePhone(value))),
    terms: Yup.boolean().oneOf([true], 'Please agree to the terms and conditions'),
  })

  let formik = useFormik({
    initialValues: { name: '', email: '', password: '', rePassword: '', phone: '', terms: false },
    validationSchema,
    onSubmit: handleRegister
  })

  const fieldError = (field) => formik.errors[field] && formik.touched[field]
    ? <div className='alert alert-danger py-2 mt-2' role='alert'>{formik.errors[field]}</div> : null;

  return (
    <div className="d-flex flex-column flex-md-row align-items-stretch" style={{ minHeight: '100vh' }}>
      <div className="col-md-6 d-flex align-items-center justify-content-center p-4">
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <h1 className="fw-bold mb-4 text-center">Create Account</h1>
          {apiError ? <div className="alert alert-danger" role="alert">{apiError}</div> : null}
          <form onSubmit={formik.handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name:</label>
              <input autoComplete="name" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.name} type="text" id="name" name="name" className="form-control" />
              {fieldError('name')}
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email:</label>
              <input autoComplete="email" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} type="email" id="email" name="email" className="form-control" />
              {fieldError('email')}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password:</label>
              <input autoComplete="new-password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} type="password" id="password" name="password" className="form-control" />
              <div className="form-text">At least 6 characters.</div>
              {fieldError('password')}
            </div>
            <div className="mb-3">
              <label htmlFor="rePassword" className="form-label">Confirm password:</label>
              <input autoComplete="new-password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.rePassword} type="password" id="rePassword" name="rePassword" className="form-control" />
              {fieldError('rePassword')}
            </div>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label">Phone:</label>
              <input autoComplete="tel" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.phone} type="tel" id="phone" name="phone" className="form-control" placeholder="01012345678" />
              <div className="form-text">Egyptian number, e.g. 01012345678 or +201012345678.</div>
              {fieldError('phone')}
            </div>
            <div className="form-check mb-3">
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} checked={formik.values.terms} type="checkbox" className="form-check-input" id="terms" name="terms" />
              <label className="form-check-label" htmlFor="terms">I agree to the terms and conditions</label>
              {fieldError('terms')}
            </div>
            <button disabled={isloading} type="submit" className="btn btn-primary w-100">
              {isloading ? <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Creating account...</> : 'Sign up'}
            </button>
            <p className="text-muted text-center mt-3 mb-0" style={{ fontSize: '0.8rem' }}>Register fix v2</p>
          </form>
        </div>
      </div>
      <div className="col-md-6 d-none d-md-block" style={{ backgroundImage: `url(${img1})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
    </div>
  )
}
