
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cartId } = useParams();
  const [formData, setFormData] = useState({
    details: "",
    phone: "",
    city: "",
  });
  const [message, setMessage] = useState("");

  const headers = {
    token: localStorage.getItem("user token"),
  };

  // التحقق من وجود الـ token قبل إرسال الطلب
  if (!headers.token) {
    return (
      <div className="alert alert-danger text-center">
        Please log in to proceed with the checkout.
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
        { shippingAddress: formData, redirectUrl: "http://localhost:5173/allorders" }, // تم إضافة رابط التوجيه هنا
        {
          headers,
        }
      );
      setMessage("Redirecting to payment...");
      window.location.href = data.session.url;  // سيتم التوجيه إلى رابط الـ session URL
    } catch (err) {
      setMessage("Checkout failed, please try again.");
    }
  };

  return (
    <section className="container mt-5 py-5">
      <h3 className="fw-bold mb-4 text-center text-primary">Checkout</h3>

      {message && <div className="alert alert-info text-center">{message}</div>}

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Details</label>
            <input
              type="text"
              className="form-control"
              onChange={(e) =>
                setFormData({ ...formData, details: e.target.value })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Phone</label>
            <input
              type="tel"
              className="form-control"
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">City</label>
            <input
              type="text"
              className="form-control"
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              required
            />
          </div>

          <button
            className="btn btn-success w-100"
            style={{
              background: "linear-gradient(90deg, #FFB6C1, #ADD8E6)",
            }}
          >
            <i className="fas fa-money-check-alt"></i> Pay Now
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to="/carts" className="btn btn-outline-secondary">
            <i className="fas fa-arrow-left"></i> Back to Cart
          </Link>
        </div>
      </div>
    </section>
  );
}
