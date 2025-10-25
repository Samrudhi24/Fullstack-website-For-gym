import React from 'react';
import shake from "../assets/shake.jpg";
import fruits from "../assets/fruits.jpg";
import paneer from "../assets/paneer.jpg";

import img2 from "../assets/img2.jpg";  // Image for Protein Supplements
import img3 from "../assets/img3.jpg";  // Image for Diet Plans
import img4 from "../assets/img4.jpg";  // Image for Sharp Memory
import img7 from "../assets/img7.jpg"; // or whatever the correct path is
import weightloss from "../assets/weightloss.jpg"; // or whatever the correct path is
import milk from "../assets/milk.jpg"; // or whatever the correct path is
    
import salad from "../assets/salad.jpg"; // adjust the filename/path as needed
import saffola from "../assets/saffola.jpg"; // adjust the filename/path as needed
import './Nutrient.css';  // Make sure this CSS file exists with proper styling
import './dropdown.css';  // Make sure this CSS file exists with proper styling
import '../app.css';  // Make sure this CSS file exists with proper styling

const Nutrition26_80 = () => {
  return (
    <div className="nutrition-container">
      <h1>Nutrition Diet Chart (Age 18–25)</h1>
      <div className="diet-dashboard">
      <div className="card">
          <h3>🍉 Fruits Bowl</h3>
          <img src={img2} alt="Fruits Bowl" className="card-img" />
          <ul>
          <li fontweight="bold"> Fruits Bowl</li>
            <li>Mix of apple, papaya, berries, and orange</li>
          </ul>
        </div>
        <div className="card">
          <h3>Saffola</h3>
          <img src={saffola} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Saffola</li>
          </ul>
        </div>
        <div className="card">
          <h3>Diet Meal</h3>
          <img src={img7} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Mix of Cuccumbar and Carrot and other lefy Vegitable</li>
          </ul>
        </div>
        <div className="card">
          <h3>Cows Milk</h3>
          <img src={milk} alt="Salad Bowl" className="card-img" />
           <ul>
            <li>Best protein source Ever</li>
            <li>One Cup of  Warm Milk Daily At Night After One Hour Of Dinner </li>
             </ul>
        </div>
        <div className="card">
          <h3>🍹 Morning Protein Shake</h3>
          <img src={img3} alt="Protein Shake" className="card-img" />
          <ul>
            <li>Whey protein </li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Paneer Tikka Dinner</h3>
          <img src={paneer} alt="Paneer Tikka" className="card-img" />
          <ul>
            <li>Grilled paneer + salad + multigrain roti</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍉 Fruits Bowl</h3>
          <img src={fruits} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Mix of apple, papaya, berries, and orange</li>
          </ul>
        </div>
        <div className="card">
          <h3>Salad</h3>
          <img src={salad} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Mix of Onion tomato and Mung</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍉 Fruits Juice</h3>
          <img src={shake} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Mix of apple, papaya, berries, and orange</li>
            <li>Mix fruits Juice helps to dedux body and increse level of blood</li>
          </ul>
        </div>
        <div className="card">
          <h3>WeightLoss management</h3>
          <img src={weightloss} alt="Fruits Bowl" className="card-img" />
          <ul>
            <li>Weight loss</li>
            <li>Muscles Gain</li>
            <li>Memory Becoming Sharper Increase Concentration</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Nutrition26_80;