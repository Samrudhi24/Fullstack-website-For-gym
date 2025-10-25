import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer-text'>
        <p>Lets Grow Up With Sky Fitness</p>
      </div>
      <div className="footer-content">
        {/* About Us Section */}
        <div className="about-us" style={{ fontSize: '40px', fontWeight: 'bold',color:"#0095ff" }}>
          <h1>About Us</h1>
          <p> 
            Our mission is to create a supportive and inclusive fitness
            environment where every individual feels empowered to reach their
            personal goals. Our state-of-the-art gym features top-of-the-line
            equipment, spacious workout areas, and specialized zones for yoga,
            cardio, strength training, and more.
          </p>
        </div>

        {/* Contact Us Section */}
        <div className="contact-us"   style={{ fontSize: '40px', fontWeight: 'bold',color:"#0095ff" }}>
          <h1>Contact Us</h1>
          <p>
             patilsamrudhi245@gmail.com
          </p>
          <p>
            +123 456 789
          </p>

          {/* Social Media Links */}
          <div className="social-icons"   style={{ fontSize: '20px', backgroundcolour:'whitesmoke',fontWeight: 'bold',color:"#0095ff" }}>
            <a href="#" aria-label="Facebook">
              <FaFacebook/>
              </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram/>
               </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter/>
              </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom"   style={{ fontSize: '40px', fontWeight: 'bold',color:"#0095ff" }}>
        <p>&copy; {new Date().getFullYear()} Sky Fitness. All Rights Reserved.</p>
      </div>
      </footer>
  )
}

export default Footer
