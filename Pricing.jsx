import React from "react";
import { Check } from "lucide-react"; // Icon for the features list
import { Link } from "react-router-dom"; // For navigation links

const Pricing = () => {
  const pricing = [
    {
      imgUrl: "/images/pricing.jpg", // Ensure the image is in the correct folder
      title: "QUARTERLY",
      price: 3000,
      length: 3,
    },
    {
      imgUrl: "/images/pricing.jpg",
      title: "HALF-YEARLY",
      price: 18000,
      length: 6,
    },
    {
      imgUrl: "/images/pricing.jpg",
      title: "YEARLY",
      price: 36000,
      length: 12,
    },
  ];

  return (
    <section className="pricing">
      <h1 className="pricing-header">SKY FITNESS PLANS</h1>
      <div className="wrapper">
        {pricing.map((plan) => (
          <div className="card" key={plan.title}>
            <img src={plan.imgUrl} alt={plan.title} className="card-img" />
            <div className="title">
              <h1>{plan.title}</h1>
              <h2>PACKAGE</h2>
              <h3>Rs {plan.price}</h3>
              <p>For {plan.length} Months</p>
            </div>
            <div className="description">
              <p>
                <Check /> Equipment
              </p>
              <p>
                <Check /> All day free Training
              </p>
              <p>
                <Check /> Free Restroom
              </p>
              <p>
                <Check /> 24/7 Skilled Support
              </p>
              <p>
                <Check /> 20 days freezing option
              </p>
              <Link to="/" className="join-now">
                Join now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
