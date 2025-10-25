// import React from 'react'
// import { useAuth0 } from "@auth0/auth0-react";

// const Navbar = () => {
//   const { loginWithRedirect, isAuthenticated, logout,  user } = useAuth0();
//   return (
//     <>
//       <header className="header">
//         <p className="logo">SKY FITNESS</p>
//         <nav className="nav">
//           <ul className="ul">
//             <li className="active"><a href="#home" className="link">Home</a></li>
//             <li className="active"><a href="#contact_us" className="link">Contact Us</a></li>
//             <li className="active"><a href="#about_us" className="link">About Us</a></li>
//             {isAuthenticated ? (
//                <li className='button'>
//                <button   className="logout-btn" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
//                  Log Out
//                  </button>
//               </li>
//             ) : (
//               <li className='button2'><button  className="login-btn" onClick={() => loginWithRedirect()}>Log In</button>
//             </li>
//            )}

//       </ul>
//       {isAuthenticated && (
//         <div className="user-info">
//           <p>Welcome {user.name}</p>
//         </div>
//       )}

//         </nav>
//       </header>
//       {/* Display user info below header on the left */}




//     </>



//   )
// };



// export default Navbar





{/*import React from 'react';
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";  // Import useNavigate from react-router-dom
import { Link } from "react-router-dom";
 

const Navbar = () => {
  const { isAuthenticated, user } = useAuth0();
  const navigate = useNavigate();  // Initialize useNavigate

  const handleHomeClick = () => {
    window.open('/home', '_blank');  // Open in new tab
  };

  const handleContactClick = () => {
    window.open('/contact', '_blank');   
  };

  const handleAboutClick = () => {
    navigate('/about');  // Navigate to the about page
  };

  const handleLoginClick = () => {
    navigate('/login');  // Navigate to the login page
  };

  const handleRegisterClick = () => {
    navigate('/register');  // Navigate to the register page
  };
  const handleNutitionrClick = () => {
    navigate('/nutrition');  // Navigate to the register page
  };

  return (
    <header className="header">
      <p className="logo" style={{ fontSize: '36px', fontWeight: 'bold' }}>
        SKY FITNESS
      </p>


      <nav className="nav">
        <ul className="ul">
          <li className="active"><a href="#home" className="link" onClick={handleHomeClick}>Home</a></li>
          <li className="active"><a href="#contact_us" className="link" onClick={handleContactClick}>Contact Us</a></li>
          <li className="active"><a href="#about_us" className="link" onClick={handleAboutClick}>About Us</a></li>
          <li className="active"><a href="#login" className="link" onClick={handleLoginClick}>Login</a></li>
          <li className="active"><a href="#register" className="link" onClick={handleRegisterClick}>Register</a></li>
          <li className="active"><a href="#nutrition" className="link" onClick={() => navigate('/nutrition')}>Nutrition</a></li>
          <li><Link to="/nutrition">Nutrition</Link></li>

        </ul>

        {/* User Info (Only when logged in) 
        {isAuthenticated && (
          <div className="user-info">
            <p>Welcome, {user.name}</p>
            <img src={user.picture} alt="User Profile" className="user-avatar" />
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;*/}

import React from 'react';
import { useAuth0 } from "@auth0/auth0-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const { isAuthenticated, user } = useAuth0();
  const navigate = useNavigate();
  
  const handleNavigate = (path) => {
    navigate(path);
  };


  return (
    
    <header className="header">
      <p className="logo" style={{ fontSize: '36px', fontWeight: 'bold' }}>
        SKY FITNESS
      </p>
      

      <nav className="nav">
        <ul className="ul">
          <li><Link className="link" to="/">Home</Link></li>
          {/*<li><Link className="link" to="/contact">Contact Us</Link></li>
          <li><Link className="link" to="/about">About Us</Link></li>*/}
          <li><Link className="link" to="/login">Login</Link></li>
          <li><Link className="link" to="/register">Register</Link></li>
          <li><Link className="link" to="/nutrition">Nutrition</Link></li>
         {/*<li>
            <select onChange={handleNutritionChange} className="link select-nutrition">
              <option value="">Nutrition</option>
              <option value="/nutrition/18-25">Age 18–25</option>
              <option value="/nutrition/26-80">Age 26–80</option>
              <option value="/nutrition/81-99">Age 81–99</option>
            </select>
          </li>*/}
           {/* Hover Dropdown for Nutrition */}
           <li className="dropdown">
            <span className="link">Nutrition ⌄</span>
            <div className="dropdown-content">
              <button onClick={() => handleNavigate('/nutrition/18-25')}>Age 18–25</button>
              <button onClick={() => handleNavigate('/nutrition/26-80')}>Age 26–80</button>
              <button onClick={() => handleNavigate('/nutrition/81-99')}>Age 81–99</button>
            </div>
          </li>

        </ul>

        {isAuthenticated && (
          <div className="user-info">
            <p>Welcome, {user.name}</p>
            <img src={user.picture} alt="User Profile" className="user-avatar" />
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
