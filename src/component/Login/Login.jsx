import React, { useContext } from 'react'
import img1 from '../../assets/overlay-bg.jpg'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { Usercontext } from '../../context/Usercontext';

export default function Login() {

  const { setIsLogin } = useContext(Usercontext);
  let navigate = useNavigate();

  async function handlelogin(formsData) {
    axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', formsData)
      .then((response) => {
        console.log('success', response)
        if (response.data.message === 'success') {
          setIsLogin(response.data.token);
          localStorage.setItem('user token', response.data.token);
          navigate('/');
        }
      })
      .catch((error) => {
        console.log('error', error)
      })
  }

  let validationSchema = Yup.object({
    email: Yup.string().required("email is required").email("invalid email"),
    password: Yup.string().required("password is required").matches(/^[A-Z][a-z0-9]{6,8}$/, 'incorrect password'),
  })

  let formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: validationSchema,
    onSubmit: handlelogin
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
                <img src={img1} alt="Logo" width="150" height="150" className="rounded-circle" />
              </div>
              <h2 className="fs-6 fw-normal text-center text-dark mb-4">Enter your details to login</h2>
              <form onSubmit={formik.handleSubmit}>
                <div className="form-floating mb-3">
                  <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="email" className="form-control" name="email" id="email" value={formik.values.email} placeholder="name@example.com" required />
                  <label htmlFor="email">Email</label>
                  {formik.touched.email && formik.errors.email && (
                    <div className='text-danger small'>{formik.errors.email}</div>
                  )}
                </div>
                <div className="form-floating mb-3">
                  <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className="form-control" name="password" id="password" value={formik.values.password} required />
                  <label htmlFor="password">Password</label>
                  {formik.touched.password && formik.errors.password && (
                    <div className='text-danger small'>{formik.errors.password}</div>
                  )}
                </div>
                <div className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" id="iAgree" required />
                  <label className="form-check-label text-dark" htmlFor="iAgree">
                    I agree to the <a href="#!" className="link-primary">terms and conditions</a>
                  </label>
                </div>
                <div className="d-grid">
                  <button className="btn btn-muted" style={{ background: 'linear-gradient(90deg, #FFB6C1, #ADD8E6)' }} type="submit">Login</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}