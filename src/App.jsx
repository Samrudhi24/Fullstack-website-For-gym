import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import WorkoutSession from './component/WorkoutSession';
import Gallery from './component/Gallery';
import Pricing from './component/Pricing';
import Contact from './component/Contact';
import BMICalculator from './component/BMICalculator';
import Footer from './component/Footer';
import { BrowserRouter, Routes, Route } from "react-router-dom";  // Import Routes and Route to manage routing
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import NewLogin from './component/login/newlogin';
import Register from './component/login/register'; // Import the Register component
import Nutrition from './component/Nutrition';

import Nutrition18_25 from './component/Nutrition18_25';
import Nutrition26_80 from './component/Nutrition26_80';
import Nutrition81_99 from './component/Nutrition81_99';


 



const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
    {console.log("App loaded")}
      <Routes>
        {/* Main Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <WorkoutSession />
              <Gallery />
              <Pricing />
              <Contact />
              <BMICalculator />
              <Footer />
            </>
          }
        />

        {/* Other Pages */}
        <Route path="/login" element={<NewLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/nutrition" element={<Nutrition />} />


        <Route path="/nutrition/18-25" element={<Nutrition18_25 />} />
        <Route path="/nutrition/26-80" element={<Nutrition26_80 />} />
        <Route path="/nutrition/81-99" element={<Nutrition81_99 />} />
        <Route 
          path="*"
          element={
            <div style={{ padding: "2rem", textAlign: "center" }}>
              <h2>404 - Page Not Found</h2>
            </div>
          }
          />
          </Routes>
      <ToastContainer theme='dark' position='top-center' />

     {/*} <Routes>
        <Route path="/login" element={<NewLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Hero/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/About" element={<WorkoutSession/>} />
        <Route path="/nutrient" element={<Nutrition />} />

      </Routes>
      <Navbar />
      <Hero />
      <WorkoutSession />
      <Gallery />
      <Pricing />
      <Contact />
      <BMICalculator />
      <Footer />
      <ToastContainer theme='dark' position='top-center' /> */}
    </BrowserRouter>
   
  );
}

export default App;
