import { Link } from "react-router-dom";

export default function Allorders() {
  return (
    <div className="container text-center mt-5 py-5 my-5 ">
      <h2 className="text-success fw-bold">Payment Successfully!</h2>
      <p className="text-muted">
        Your payment has been completed. Thank you for shopping <i className="fa-solid fa-heart text-danger"></i>!
      </p>

      <Link to="/" className="btn text-dark bold mt-3"style={{
  background: 'linear-gradient(to bottom,rgba(179, 137, 189, 1),rgb(109, 142, 198))'
}}>
        Back to Home
      </Link>
    </div>
  );
}
