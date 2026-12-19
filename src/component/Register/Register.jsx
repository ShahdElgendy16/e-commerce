import React, { useContext, useState } from 'react'
import img1 from '../../assets/overlay-bg.jpg'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import Loader from '../Loader/Loader';
import { Usercontext } from '../../context/Usercontext';

export default function Register() {
  const { setIsLogin } = useContext(Usercontext);
  const [isloading, setIsloading] = useState(false);
  const [apiError, setApiError] = useState('');
  let navigate = useNavigate();

  async function handleRegister(formsData) {
    setIsloading(true);
    setApiError('');
    try {
      const response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', formsData, { timeout: 15000 });
      if (response.data.message === 'success') {
        setIsLogin(response.data.token);
        localStorage.setItem('user token', response.data.token);
        navigate('/login');
      } else {
        setApiError(response.data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setApiError(
        error?.response?.data?.message ||
        (error?.code === 'ECONNABORTED'
          ? 'The server took too long to respond. Please try again.'
          : 'Could not reach the server. Check your connection and try again.')
      );
    } finally {
      setIsloading(false);
    }
  }

  let validationSchema = Yup.object({
    name: Yup.string().required("Name is required").min(3, 'min length is 3').max(15, 'max length is 15'),
    email: Yup.string().required("email is required").email("Enter valid email"),
    password: Yup.string().required("Password is required").matches(/^[A-Z][a-z0-9]{6,8}$/, 'Password must be 7-9 characters, start with a capital letter, then lowercase letters or numbers (e.g. Demo123)'),
    rePassword: Yup.string().required("Repassword is required").oneOf([Yup.ref('password')], 'Password and repassword not match'),
    phone: Yup.string().required("Phone is required").matches(/^01[1250][0-9]{8}$/, 'Enter valid phone number'),
  })

  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },
    validationSchema,
    onSubmit: handleRegister
  })

  return (
    <div className="d-flex flex-column flex-md-row align-items-stretch" style={{ minHeight: '100vh' }}>
      <div className="col-md-6 d-flex align-items-center justify-content-center p-4">
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <h1 className="fw-bold mb-4 text-center">Create Account</h1>
          {apiError ? <div className="alert alert-danger" role="alert">{apiError}</div> : null}
          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name:</label>
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.name} type="text" id="name" name="name" className="form-control" />
              {formik.errors.name && formik.touched.name ? <div className='alert alert-danger'>{formik.errors.name}</div> : null}
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email:</label>
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} type="email" id="email" name="email" className="form-control" />
              {formik.errors.email && formik.touched.email ? <div className='alert alert-danger'>{formik.errors.email}</div> : null}
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password:</label>
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} type="password" id="password" name="password" className="form-control" />
              {formik.errors.password && formik.touched.password ? <div className='alert alert-danger'>{formik.errors.password}</div> : null}
            </div>
            <div className="mb-3">
              <label htmlFor="rePassword" className="form-label">Confirm password:</label>
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.rePassword} type="password" id="rePassword" name="rePassword" className="form-control" />
              {formik.errors.rePassword && formik.touched.rePassword ? <div className='alert alert-danger'>{formik.errors.rePassword}</div> : null}
            </div>
            <div className="mb-3">
              <label htmlFor="phone" className="form-label">Phone:</label>
              <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.phone} type="tel" id="phone" name="phone" className="form-control" />
              {formik.errors.phone && formik.touched.phone ? <div className='alert alert-danger'>{formik.errors.phone}</div> : null}
            </div>
            <div className="form-check mb-3">
              <input type="checkbox" className="form-check-input" id="terms" required />
              <label className="form-check-label" htmlFor="terms">I agree to the terms and conditions</label>
            </div>
            <button disabled={isloading} type="submit" className="btn btn-primary w-100">{isloading ? <Loader /> : 'Sign up'}</button>
          </form>
        </div>
      </div>
      <div className="col-md-6 d-none d-md-block" style={{ backgroundImage: `url(${img1})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
    </div>
  )
}
