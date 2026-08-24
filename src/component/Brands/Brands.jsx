import React from 'react';

export default function Brands() {
  return (
    <div className="vh-100 d-flex flex-column justify-content-center align-items-center bg-light text-center">
      <h2 className="fw-bold mb-3" style={{ color: '#6a0572', fontFamily: 'Poppins, sans-serif' }}>
        Our Brands
      </h2>

      <img
        src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
        alt="No brands found"
        style={{ width: '150px', marginBottom: '20px' }}
      />

      <div
        className="shadow p-4"
        style={{
          width: '600px',
          borderRadius: '25px',
          background: 'linear-gradient(135deg, #fceabb 0%,rgb(124, 122, 117) 100%)',
          fontFamily: 'Poppins, sans-serif',
          color: '#333',
        }}
      >
        <p className="mb-2" style={{ fontSize: '20px' }}>
          No Brands in the API! <i className="fa-solid fa-face-sad-cry text-warning"></i>
        </p>
      </div>
    </div>
  );
}