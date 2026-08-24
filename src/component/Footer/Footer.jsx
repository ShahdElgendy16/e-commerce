import React from 'react';

export default function Footer() {
    return (
        <div className="footer-wrapper" style={footerWrapperStyle}>
            <footer className="bg-light text-dark py-4" style={footerStyle}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4">
                            <h4 className="fw-bold">ShopJoy</h4>
                            <p>Your go-to store for amazing products</p>
                        </div>
                        <div className="col-lg-4">
                            <h5 className="fw-bold">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="/" className="text-decoration-none text-dark">Home</a></li>
                                <li><a href="/carts" className="text-decoration-none text-dark">Carts</a></li>
                                <li><a href="/brands" className="text-decoration-none text-dark">Brands</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-4">
                            <h5 className="fw-bold">Follow Us</h5>
                            <div>
                                <a href="https://facebook.com" className="text-dark me-3"><i className="fa-brands fa-facebook"></i></a>
                                <a href="https://instagram.com" className="text-dark me-3"><i className="fa-brands fa-instagram"></i></a>
                                <a href="https://youtube.com" className="text-dark"><i className="fa-brands fa-youtube"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

const footerWrapperStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '100vh',  // Full page height
};

const footerStyle = {
    background: 'linear-gradient(90deg, #FFB6C1, #ADD8E6)',
    marginTop: 'auto',  // Pushes footer to the bottom
};