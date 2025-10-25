import React from 'react';
import shake from "../assets/shake.jpg";
import fruits from "../assets/fruits.jpg";
import paneer from "../assets/paneer.jpg";
import nutrela from "../assets/nutrela.jpg"; // adjust the filename/path as needed
import bone from "../assets/bone.jpg"; // adjust the filename/path as needed
import men from "../assets/men.jpg"; // adjust the filename/path as needed
import soya from "../assets/soya.jpg"; // adjust the filename/path as needed
import vitamin from "../assets/vitamin.jpg"; // adjust the filename/path as needed
import weightloss from "../assets/weightloss.jpg"; // adjust the filename/path as needed
import Aloevera from "../assets/Aloevera.jpg"; // adjust the filename/path as needed
import protein from "../assets/protein.jpg"; // Add the correct path
import beetroot from "../assets/beetroot.jpg"; // Add the correct path
import milk from "../assets/milk.jpg"; // or whatever the correct path is

import './Nutrient.css';  // Make sure this CSS file exists with proper styling
import './dropdown.css';  // Make sure this CSS file exists with proper styling
import '../app.css';  // Make sure this CSS file exists with proper styling


const Nutrition81_99 = () => {
  return (
    <div className="nutrition-container">
    <h1>Nutrition Diet Chart (Age 81–99)</h1>
    <div className="diet-dashboard">
      <div className="card">
        <h3>🥣 Breakfast Porridge</h3>
        <img src={nutrela} alt="Nutrela" className="card-img" />
        <ul>
          <li>Nutrela For Women</li>
          <li>Bones Becoming Strong And Feel Energetic</li>
          <li>Daily One 1 and 1/2 Spoon mix In One Cup Of warm Milk At Early In The Morning</li>
        </ul>
      </div>
      <div className="card">
        <h3>Vitamin</h3>
        <img src={vitamin} alt="Vitamins" className="card-img" />
        <ul>
          <li>Vitamin for Men and Women</li>
          <li>Increases Calcium</li>
        </ul>
      </div>
      <div className="card">
        <h3>🥣 Breakfast Shake</h3>
        <img src={shake} alt="Shake" className="card-img" />
        <ul>
          <li>Oats + Milk + Banana + Honey</li>
        </ul>
      </div>
      <div className="card">
        <h3>🍇 Soft Fruits Bowl</h3>
        <img src={fruits} alt="Fruits" className="card-img" />
        <ul>
          <li>Mango, Kiwi, Berries, Banana</li>
        </ul>
      </div>
      <div className="card">
        <h3>Aloevera Juice</h3>
        <img src={Aloevera} alt="Aloevera" className="card-img" />
        <ul>
          <li>Best for Healthy Lifestyle</li>
        </ul>
      </div>
      <div className="card">
        <h3>Nutrela Omega</h3>
        <img src={bone} alt="Nutrela Omega" className="card-img" />
        <ul>
          <li>Good for bones and protein intake</li>
        </ul>
      </div>
      <div className="card">
        <h3>🍲 Easy-to-Digest Dinner</h3>
        <img src={paneer} alt="Dinner" className="card-img" />
        <ul>
          <li>Paneer + Dal Khichdi + Curd</li>
        </ul>
      </div>
      <div className="card">
        <h3>Beetroot Raita</h3>
        <img src={beetroot} alt="Beetroot" className="card-img" />
        <ul>
          <li>Beetroot + Curd Raita</li>
        </ul>
      </div>
      <div className="card">
        <h3>Cows Milk</h3>
        <img src={milk} alt="Beetroot" className="card-img" />
        <ul>
          <li>best protein Source Ever</li>
        </ul>
      </div>
      <div className="card">
        <h3>Weightloss Management</h3>
        <img src={weightloss} alt="Weightloss" className="card-img" />
        <ul>
          <li>For weight reduction</li>
        </ul>
      </div>
      <div className="card">
        <h3>Power vita</h3>
        <img src={protein} alt="Protein" className="card-img" />
        <ul>
          <li>Weight Gain</li>
          <li>Muscles Gain</li>
          <li>Daily One 1 and 1/2 Spoon mix In One Cup Of warm Milk At Early In The Morning</li>
        </ul>
      </div>
      <div className="card">
        <h3>Nutrela For Men</h3>
        <img src={men} alt="Protein" className="card-img" />
        <ul>
          <li> <li>Nutrela For Women</li>
          <li>Bones Becoming Strong And Feel Energetic</li></li>
          <li>Daily One 1 and 1/2 Spoon mix In One Cup Of warm Milk At Early In The Morning</li>
        </ul>
      </div>
    </div>
  </div> // ✅ All properly closed
);
};



export default Nutrition81_99;
