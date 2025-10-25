import React from 'react';
import './Nutrient.css';  // Make sure this CSS file exists with proper styling
import img1 from "../assets/img1.jpg";  // Protein image for the main header
import img2 from "../assets/img2.jpg";  // Image for Protein Supplements
import img3 from "../assets/img3.jpg";  // Image for Diet Plans
import img4 from "../assets/img4.jpg";  // Image for Sharp Memory
import img5 from "../assets/img4.jpg";  // Image for Sample Meal Plan
import img6 from "../assets/img4.jpg";  // Image for Sample Meal Plan
import img7 from "../assets/img7.jpg"; // or whatever the correct path is
    
import salad from "../assets/salad.jpg"; // adjust the filename/path as needed
import shake from "../assets/shake.jpg"; // adjust the filename/path as needed
import fruits from "../assets/fruits.jpg"; // adjust the filename/path as needed
import saffola from "../assets/saffola.jpg"; // adjust the filename/path as needed
import paneer from "../assets/paneer.jpg"; // adjust the filename/path as needed
import nutrela from "../assets/nutrela.jpg"; // adjust the filename/path as needed
import bone from "../assets/bone.jpg"; // adjust the filename/path as needed
import men from "../assets/men.jpg"; // adjust the filename/path as needed
import soya from "../assets/soya.jpg"; // adjust the filename/path as needed
import vitamin from "../assets/vitamin.jpg"; // adjust the filename/path as needed
import weightloss from "../assets/weightloss.jpg"; // adjust the filename/path as needed
import Aloevera from "../assets/Aloevera.jpg"; // adjust the filename/path as needed
import proteinbar from "../assets/proteinbar.jpg"; // adjust the filename/path as needed
import magicmasala from "../assets/proteinbar.jpg"; // adjust the filename/path as needed
import roastedmasala from "../assets/roastedmasala.jpg"; // adjust the filename/path as needed
import protein from "../assets/protein.jpg"; // Add the correct path













const Nutrition = () => {
  return (
    <div className="nutrition-container">
      <h1>🥦 Protein & Diet Plan</h1>
      
      {/* Main Banner Image */}
      <img src={img1} alt="Protein and Diet" className="nutrition-img" />
      <img src={fruits} alt="Protein and Diet" className="nutrition-img" />

      <div className="diet-dashboard">
        {/* Recommended Protein Supplements */}
        <div className="card">
          <h3>💊 Recommended Proteins</h3>
          <img src={img2} alt="Protein Supplements" className="card-img" />
          <ul>
            <li>Whey Protein Isolate</li>
            <li>Casein Protein</li>
            <li>Plant-Based Protein</li>
            <li>Creatine Monohydrate</li>
          </ul>
        </div>

        {/* Diet Plans */}
        <div className="card">
          <h3>🍽️ Protein Shake</h3>
          <img src={img3} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight Gain:</strong> High protein, low carb</li>
            <li><strong>Muscle Gain:</strong> High protein, moderate carb</li>
            <li><strong>Maintenance:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        {/* Diet Plans */}
         <div className="card">
          <h3>🍽️ Diet Meal</h3>
          <img src={img7} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Sample Meal Plan</h3>
          <img src={salad} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Nutrela For Mens</h3>
          <img src={men} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Nutrela For Womens</h3>
          <img src={nutrela} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Nutrela Soya Chunks</h3>
          <img src={soya} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Nutrela Magic Masala</h3>
          <img src={magicmasala} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Sugar Free And Diabities friendly:</strong> </li>
           
          </ul>
        </div>
        <div className="card">
          <h3>🍽️Bone</h3>
          <img src={bone} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Bones become Strong:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
       
        <div className="card">
          <h3>🍽️Vitamin</h3>
          <img src={vitamin} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Weight loss:</strong> High protein, low carb</li>
            <li><strong>Muscle gain:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Fruits Shake</h3>
          <img src={shake} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Best for Health:</strong> High protein, low carb</li>
            <li><strong>Memory Become sharper:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Dedaux Body:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>

        <div className="card">
          <h3>🍽️ Protein Bar</h3>
          <img src={proteinbar} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Testy And Healthy Bar:</strong> High protein, low carb</li>
            
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Weight Management</h3>
          <img src={weightloss} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong> For The Weight Loss:</strong> High protein, low carb</li>
            
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Aloevera Juice</h3>
          <img src={Aloevera} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Best Weight Loss:</strong> High protein, low carb</li>
            <li><strong>Maintain Bllod Pressure:</strong> Balanced macros (40/30/30)</li>
            <li><strong>Dedaux Body:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Roasted Diet</h3>
          <img src={roastedmasala} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Quoina Puff Masala:</strong> High protein, low carb</li>
            <li><strong>Testy & Heathy diet:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
         
        {/* Diet Plans */}
        <div className="card">
          <h3>🍽️ Protein Food
          </h3>
          <img src={protein} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong>Healthy Food:</strong> High protein, low carb</li>
            <li><strong>develop Concentration:</strong> Balanced macros (40/30/30)</li>
          </ul>
        </div>
        <div className="card">
          <h3>🍽️ Protein Food
          </h3>
          <img src={saffola} alt="Diet Plans" className="card-img" />
          <ul>
            <li><strong> Saffola Protein Milk Shake:</strong> High protein, low carb</li>
          </ul>
        </div>
        <div className="card">
          <h3>📅 Diary Food</h3>
          <img src={paneer} alt="Sample Meal Plan" className="card-img" />
          <ul>
            <li>✅ <strong>Breakfast:</strong> Oats + Banana + Whey Shake</li>
            <li>✅ <strong>Snack:</strong>  Greek Yogurt</li>
            <li>✅ <strong>Dinner:</strong> Paneer/Tofu + Veggies + Quinoa</li>
          </ul>
        </div>


        {/* Sample Meal Plan */}
        <div className="card">
          <h3>📅 Almonds</h3>
          <img src={img5} alt="Sample Meal Plan" className="card-img" />
          <ul>
            <li>✅ <strong>Memory Become Sharp:</strong> Oats + Banana + Whey Shake</li>
            <li>✅ <strong>Build Concentration:</strong>  Brown Rice + Salad</li>

          </ul>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
