import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './DefaultLayout.css';
import meijer_logo from './assets/meijer_logo.png';
import Quantity from './components/Quantity';


function DefaultLayout({ children, toggleCartOverlay, toggleSignInOverlay, togglePickUpOverlay }) {
  const [userName, setUserName] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {

    const storedUser = localStorage.getItem('userName');
    if (storedUser) {
      setUserName(storedUser);
    }
  }, []);


  const handleLogout = () => {
    localStorage.removeItem('userName'); 
    setUserName(null); 
    navigate('/'); 
  };

  return (
    <div>
      <header className="App-header">
        <Link to="/">
          <img src={meijer_logo} style={{ width: '100px', height: 'auto' }} className="App-logo" alt="meijer_logo" />
        </Link>
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <button type="submit" className="search-btn">
            <i className="fas fa-search"></i>
          </button>
        </div>
        <div className="menu-icon">
          <i className="fas fa-bars"></i>
        </div>
        <div className="dropdowns">
          {userName ? (
            <div
              className={`dropdown ${dropdownOpen ? 'open' : ''}`}
              onClick={() => setDropdownOpen(!dropdownOpen)} 
            >
              <i className="fas fa-user"></i>
              <span>Welcome, {userName}</span>
              <i className="fas fa-chevron-down"></i>
              {dropdownOpen && (
                <div className="dropdown-content">
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="dropdown" onClick={toggleSignInOverlay}>
              <i className="fas fa-user"></i>
              <span>
                Sign Up
              </span>
              <i className="fas fa-chevron-down"></i>
            </div>
          )}
          <div className="dropdown" onClick={togglePickUpOverlay}>
            <i className="fas fa-shopping-bag"></i>
            <span>Pickup</span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div className="dropdown" onClick={toggleCartOverlay}>
            <i className="fas fa-shopping-cart"></i>
            <div className= "Products-quantity">
              <Quantity/>
            </div>
            <span>Cart</span>
            <i className="fas fa-chevron-down"></i>
          </div>
        </div>
      </header>
      <header className="Navigator">
        <nav>
          <ul>
            <li>
              <Link to="/AllDepartments">
                <i className="fa-solid fa-list"></i>
                All Departments
              </Link>
            </li>
            <li><Link to="/PurpleCow">Purple Cow</Link></li>
            <li><Link to="/Fresh">Fresh</Link></li>
            <li><Link to="/TrueGoodness">True Goodness</Link></li>
            <li><Link to="/Frederiks">Frederik's</Link></li>
            <li><Link to="/MeijerBrand">Meijer Brand</Link></li>
            <li><Link to="/SimplyGive">Simply Give</Link></li>
          </ul>
        </nav>
      </header>
      <div className="promotion">Join our <b>mPerks program</b> and earn exclusive rewards</div>
      <main>{children}</main>
    </div>
  );
}

export default DefaultLayout;
