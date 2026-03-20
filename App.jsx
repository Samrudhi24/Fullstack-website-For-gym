import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router } from 'react-router-dom';
import './App.css';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import WorkoutSession from './component/WorkoutSession';
import Gallery from './component/Gallery';
import Pricing from './component/Pricing';
import Contact from './component/Contact';
import BMICalculator from './component/BMICalculator';
import Footer from './component/Footer';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Hero />
      <WorkoutSession />
      <Gallery />
      <Pricing />
      <Contact />
      <BMICalculator />
      <Footer />
      <ToastContainer theme='dark' position='top-center' />
    </Router>
  );
}

export default App;
