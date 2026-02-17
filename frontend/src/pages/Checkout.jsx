import React, { useState, useEffect } from "react";
import { getCart, clearCart } from "../cart";
import "../styles/global.css";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [details, setDetails] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "card",
  });

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!details.name || !details.address || !details.phone) {
      alert("Please fill all fields.");
      return;
    }

    // Fake payment success after 1 sec
    setTimeout(() => {
      clearCart();
      setSuccess(true);
    }, 1000);
  };

  if (success) {
    return (
      <div className="app-wrapper">
        <div className="glass" style={{ textAlign: "center", maxWidth: 500, margin: "0 auto" }}>
          <h2>Payment Successful 🎉</h2>
          <p className="small-muted">Thank you for your purchase!</p>
          <button
            className="btn-primary"
            onClick={() => (window.location.href = "/home")}
            style={{ marginTop: 20 }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <h2 className="h1">Checkout</h2>

      <div className="grid" style={{ marginTop: 20 }}>
        {/* LEFT: Shipping Form */}
        <div className="card" style={{ padding: 24 }}>
          <h3 className="h2">Shipping Details</h3>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input
              className="input"
              placeholder="Full Name"
              value={details.name}
              onChange={(e) => setDetails({ ...details, name: e.target.value })}
            />
            <input
              className="input"
              placeholder="Phone Number"
              value={details.phone}
              onChange={(e) => setDetails({ ...details, phone: e.target.value })}
            />
            <textarea
              className="input"
              placeholder="Address"
              style={{ height: 80 }}
              value={details.address}
              onChange={(e) => setDetails({ ...details, address: e.target.value })}
            />

            <label style={{ fontWeight: 600 }}>Payment Method</label>
            <select
              className="input"
              value={details.payment}
              onChange={(e) => setDetails({ ...details, payment: e.target.value })}
            >
              <option value="card">Credit/Debit Card</option>
              <option value="upi">UPI</option>
              <option value="cod">Cash on Delivery</option>
            </select>

            <button className="btn-primary" type="submit">
              Pay ₹{total}
            </button>
          </form>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="card" style={{ padding: 24 }}>
          <h3 className="h2">Order Summary</h3>

          {cart.length === 0 ? (
            <div className="small-muted">Your cart is empty.</div>
          ) : (
            cart.map((item) => (
              <div key={item._id} style={{ marginBottom: 12 }}>
                <strong>{item.name}</strong>
                <div className="small-muted">
                  ₹{item.price} × {item.quantity}
                </div>
              </div>
            ))
          )}

          <hr style={{ margin: "16px 0", border: "none", height: 1, background: "rgba(0,0,0,0.1)" }} />

          <h3>Total: ₹{total}</h3>
        </div>
      </div>
    </div>
  );
}