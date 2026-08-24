import React from 'react';
import img from '../../assets/logo.jpg';
import { NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { counterContext } from '../../context/Countercontext';
import { Usercontext } from '../../context/Usercontext';
import { cartContext } from '../../context/cartContext';

export default function Navbar() {
  let navigate = useNavigate();
  let { isLogin, setIsLogin } = useContext(Usercontext);
  let { cartNumber } = useContext(cartContext);
  // eslint-disable-next-line no-unused-vars
  let { counter } = useContext(counterContext);

  function logout() {
    localStorage.removeItem('user token');
    setIsLogin(null);
    navigate('/login');
  }

  return (
    <nav className="navbar navbar-expand-lg shadow-sm fixed-top" style={{ background: 'linear-gradient(90deg, #FFB6C1, #ADD8E6)' }}>
      <div className="container-fluid px-3">
        <NavLink className="navbar-brand d-flex align-items-center" to="">
          <img src={img} width="50" alt="logo" className="rounded-circle" />
          <span className="ms-2 text-light fw-bold">My Shop</span>
        </NavLink>

        {}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {}
        <div className="collapse navbar-collapse" id="mainNavbar">
          {isLogin && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to={''} className="nav-link text-white">Home</NavLink>
              </li>
              <li className="nav-item position-relative">
                <NavLink to={'carts'} className="nav-link text-white">
                  Carts
                  <span className="position-absolute top-0 start-100 translate-middle badge bg-warning text-dark rounded-circle">
                    {cartNumber}
                  </span>
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to={'brands'} className="nav-link text-white">Brands</NavLink>
              </li>
            </ul>
          )}

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {!isLogin ? (
              <>
                <li className="nav-item">
                  <NavLink to={'register'} className="nav-link text-white">Register</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to={'login'} className="nav-link text-white">Login</NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <span role="button" className="nav-link text-white" onClick={logout}>Logout</span>
              </li>
            )}
            <li className="nav-item d-flex align-items-center px-2">
              <i className="fa-brands fa-square-facebook px-1 text-white"></i>
              <i className="fa-brands fa-youtube px-1 text-white"></i>
              <i className="fa-brands fa-instagram px-1 text-white"></i>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
