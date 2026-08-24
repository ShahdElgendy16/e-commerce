
import React, { useContext, useEffect, useState } from "react";
import { cartContext } from "../../context/cartContext";
import { Link } from "react-router-dom";

export default function Carts() {
  const { getProductToCart, updateProductQuantity, deleteProduct, clearUserCart } = useContext(cartContext);
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState("");

  async function getCartData() {
    const response = await getProductToCart();
    setCart(response?.data?.data);
  }

  async function handleUpdateQuantity(productId, newCount) {
    if (newCount < 1) return;
    const response = await updateProductQuantity(productId, newCount);
    setCart(response?.data?.data);
    showMessage("Quantity updated!");
  }

  async function handleDelete(productId) {
    const response = await deleteProduct(productId);
    setCart(response?.data?.data);
    showMessage("Item removed from cart.");
  }

  async function handleClearCart() {
    await clearUserCart();
    setCart({ products: [], totalCartPrice: 0 });
    showMessage("Cart cleared successfully!");
  }

  function showMessage(text) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2000);
  }

  useEffect(() => {
    getCartData();
  }, []);

  if (!cart) return <h2 className="text-center my-5">Loading cart...</h2>;

  if (cart.products.length === 0)
    return (
      <div className="text-center my-5">
        <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="empty" width="150" />
        <h3 className="mt-3">Your cart is empty</h3>
      </div>
    );

  return (
    <section className="container mt-5 py-5">
      <h3 className="fw-bold mb-4 text-center text-primary">Your Shopping Cart</h3>

      {message && <div className="alert alert-success text-center">{message}</div>}

      {cart.products.map((item) => (
        <div className="card rounded-3 mb-3 shadow-sm" key={item._id}>
          <div className="card-body d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                style={{ width: "100px", height: "100px", objectFit: "cover", marginRight: "15px", borderRadius: "10px" }}
              />
              <div>
                <h5 className="mb-1">{item.product.title}</h5>
                <p className="mb-0 text-muted">Brand: {item.product.brand?.name || "Unknown"}</p>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <button className="btn btn-sm btn-outline-danger" onClick={() => handleUpdateQuantity(item.product._id, item.count - 1)}>
                <i className="fas fa-minus"></i>
              </button>
              <span className="mx-2 fw-bold">{item.count}</span>
              <button className="btn btn-sm btn-outline-success" onClick={() => handleUpdateQuantity(item.product._id, item.count + 1)}>
                <i className="fas fa-plus"></i>
              </button>
            </div>

            <h5 className="mb-0 text-success">{item.price} EGP</h5>

            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.product._id)}>
              <i className="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      ))}

      <div className="card mt-4 p-3 shadow">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">
            Total Price: <span className="text-success">{cart.totalCartPrice} EGP</span>
          </h5>
          <div>
            <button className="btn btn-outline-danger me-2" onClick={handleClearCart}>
              <i className="fas fa-trash"></i> Clear Cart
            </button>
            <Link to={`/checkout/${cart._id}`} className="btn btn-warning">
              <i className="fas fa-credit-card"></i> Checkout
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}