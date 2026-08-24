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
  const [isloading, setIsloading] = useState(true);
  let navigate = useNavigate();

  async function handleRegister(formsData) {
    setIsloading(true);
    axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', formsData)
      .then((response) => {
        console.log('success', response)
        setIsLogin(response.data.token);
        localStorage.setItem('user token', response.data.token);
        setIsloading(false)
        if (response.data.message === 'success') {
          navigate('/login')
        }
      })
      .catch((error) => {
        console.log('error', error.response.data.message)
        setIsloading(false)
      })
  }

  let validationSchema = Yup.object({
    name: Yup.string().required("Name is required").min(3, 'min length is 3').max(15, 'max length is 15'),
    email: Yup.string().required("email is required").email("Enter valid email"),
    phone: Yup.string().required("phone is required").matches(/^01[1250][0-9]{8}$/, 'Phone is not valid'),
    password: Yup.string().required("password is required").matches(/^[A-Z][a-z0-9]{6,8}$/, 'Password is not valid'),
    rePassword: Yup.string().required("Confirm password is required").oneOf([Yup.ref('password')], 'password is not match'),
  })

  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },
    validationSchema: validationSchema,
    onSubmit: handleRegister
  })

  return (
    <>
      <section className="bg-light py-5" style={{
        background: 'linear-gradient(to bottom, #fef9ff, #e8f0fe)'
      }}>
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
          <div className="card shadow-sm border-0" style={{ width: '320px', height: 'auto', borderRadius: '20px', background: 'linear-gradient(135deg, #ffc0cb, #add8e6)' }}>
            <div className="card-body p-4">
              <div className="text-center mb-3">
                <img src={img1} alt="Logo" width="50" height="50" className="rounded-circle" />
              </div>
              <h2 className="fs-6 fw-normal text-center text-dark mb-4">Create a new account</h2>
              <form onSubmit={formik.handleSubmit}>
                <div className="form-floating mb-3">
                  <input type="text" className="form-control" name="name" id="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                  <label htmlFor="name">Username</label>
                  {formik.touched.name && formik.errors.name && (
                    <div className='text-danger small'>{formik.errors.name}</div>
                  )}
                </div>
                <div className="form-floating mb-3">
                  <input type="email" className="form-control" name="email" id="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                  <label htmlFor="email">Email</label>
                  {formik.touched.email && formik.errors.email && (
                    <div className='text-danger small'>{formik.errors.email}</div>
                  )}
                </div>
                <div className="form-floating mb-3">
                  <input type="password" className="form-control" name="password" id="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                  <label htmlFor="password">Password</label>
                  {formik.touched.password && formik.errors.password && (
                    <div className='text-danger small'>{formik.errors.password}</div>
                  )}
                </div>
                <div className="form-floating mb-3">
                  <input type="password" className="form-control" name="rePassword" id="rePassword" value={formik.values.rePassword} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                  <label htmlFor="rePassword">Re-Password</label>
                  {formik.touched.rePassword && formik.errors.rePassword && (
                    <div className='text-danger small'>{formik.errors.rePassword}</div>
                  )}
                </div>
                <div className="form-floating mb-3">
                  <input type="tel" className="form-control" name="phone" id="phone" value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur} required />
                  <label htmlFor="phone">Phone</label>
                  {formik.touched.phone && formik.errors.phone && (
                    <div className='text-danger small'>{formik.errors.phone}</div>
                  )}
                </div>
                <div className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" id="iAgree" required />
                  <label className="form-check-label text-dark" htmlFor="iAgree">
                    I agree to the <a href="#!" className="link-primary">terms and conditions</a>
                  </label>
                </div>
                <div className="d-grid">
                  <button className="btn btn-muted" style={{ background: 'linear-gradient(90deg, #FFB6C1, #ADD8E6)' }} type="submit">
                    {isloading ? 'Sign up' : <Loader />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}