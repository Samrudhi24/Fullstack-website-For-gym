import React from "react";
import { Check } from "lucide-react";

const Pricing = () => {
  const pricing = [
    { imgUrl: "/images/pricing.jpg", title: "QUARTERLY", price: 1000, length: 1 },
    { imgUrl: "/images/pricing.jpg", title: "QUARTERLY", price: 3000, length: 3 },
    { imgUrl: "/images/pricing.jpg", title: "HALF-YEARLY", price: 18000, length: 6 },
    { imgUrl: "/images/pricing.jpg", title: "YEARLY", price: 36000, length: 12 },
  ];

  const loadRazorpay = async (amount) => {
    try {
      const userEmail = localStorage.getItem("userEmail");

      // Send the amount * 100 (in paise) to the backend;
      const res = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }), // ✅ Send amount in rupees;
      
      });

      const data = await res.json();

      const options = {
        key: "rzp_test_VcXhdsAnJaDUP7", // Replace with your actual Razorpay key;
        amount: data.order.amount, // Amount should already be in paise;
        currency: "INR",
        name: "Sky Fitness",
        description: "Purchase Plan",
        order_id: data.order.id,
        handler: async function (response) {
          try {
            // Send payment info to backend for verification/storage;
            const verifyRes = await fetch("http://localhost:5000/payment-verification", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                email: userEmail, // 🔁 Send user email here
              }),
            });
            const result = await verifyRes.json();
            if (result.success) {
              alert("Payment successful and verified!");
            } else {
              alert("Payment verification failed!");
            }
          } catch (error) {
            alert("Error in payment verification.");
          }
        },
        theme: {
          color: "#0d9488",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      alert("Failed to load Razorpay: " + error.message);
    }
  };

  return (
    <section className="pricing">
      <h1 className="pricing-header">SKY FITNESS PLANS</h1>
      <div className="wrapper">
      {pricing.map((plan) => (
        <div className="card" key={`${plan.title}`}>
    <img src={plan.imgUrl} alt={plan.title} className="card-img" />
            <div className="title">
              <h1>{plan.title}</h1>
              <h2>PACKAGE</h2>
              <h3>Rs {plan.price}</h3>
              <p>For {plan.length} Months</p>
            </div>
            <div className="description">
              <p><Check /> Equipment</p>
              <p><Check /> All day free Training</p>
              <p><Check /> Free Restroom</p>
              <p><Check /> 24/7 Skilled Support</p>
              <p><Check /> 20 days freezing option</p>
              <button className="join-now" onClick={() => loadRazorpay(plan.price)}>
                Join now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
