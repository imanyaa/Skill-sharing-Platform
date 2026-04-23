import React, { useState } from "react";
import "./premium.css";

export default function Premium() {
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBuy = () => {
    setShowForm(true);
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/premium/buy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      alert(data.message);

      setShowForm(false);

    } catch (err) {
      alert("Payment failed ❌");
    }
  };

  return (
    <div className="premium-page">

      {/* HERO */}
      <div className="premium-hero">
        <div className="hero-content">
          <h1>Upgrade to Premium 🚀</h1>
          <p>Unlock unlimited learning, exclusive content, and live sessions.</p>
          <button className="upgrade-btn" onClick={handleBuy}>
            Buy Premium
          </button>
        </div>
      </div>

      {/* PRICING */}
      <div className="pricing-section">
        <h2>Choose Your Plan</h2>

        <div className="pricing-cards">

          {/* FREE */}
          <div className="price-card">
            <h3>Free</h3>
            <p className="price">$0</p>
            <ul>
              <li>✔ Limited Courses</li>
              <li>✔ Ads Supported</li>
              <li>❌ No Live Classes</li>
              <li>❌ No Certificates</li>
            </ul>
            <button className="btn-outline">Current Plan</button>
          </div>

          {/* PREMIUM */}
          <div className="price-card premium">
            <h3>Pro</h3>
            <p className="price">$9.99/mo</p>
            <ul>
              <li>✔ Unlimited Courses</li>
              <li>✔ No Ads</li>
              <li>✔ Live Sessions</li>
              <li>✔ Certificates</li>
            </ul>
            <button className="btn-primary" onClick={handleBuy}>
              Buy Now
            </button>
          </div>

        </div>
      </div>

      {/* PAYMENT FORM */}
      {showForm && (
        <div className="payment-modal">
          <div className="payment-box">
            <h2>Enter Card Details 💳</h2>

            <input
              type="text"
              name="name"
              placeholder="Cardholder Name"
              onChange={handleChange}
            />

            <input
              type="text"
              name="number"
              placeholder="Card Number"
              onChange={handleChange}
            />

            <div className="row">
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                onChange={handleChange}
              />

              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                onChange={handleChange}
              />
            </div>

            <button className="btn-primary" onClick={handleSubmit}>
              Pay Now
            </button>

            <button className="cancel-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}