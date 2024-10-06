import React from 'react';
import { Link } from 'react-router-dom';
import './DefaultLayout.css'
import meijer_logo from './assets/meijer_logo.png';

function DefaultLayout({ children }) {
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
        <div className="dropdowns">
          <div className="dropdown">
            <i className="fas fa-user"></i> 
              <span>
                <Link to="/SignInOverlay" className="link">Sign Up</Link>
              </span>
            <i className="fas fa-chevron-down"></i> 
          </div>
          <div className="dropdown">
            <i className="fas fa-shopping-bag"></i> 
              <span>Pickup</span>
            <i className="fas fa-chevron-down"></i> 
          </div>
          <div className="dropdown">
            <i className="fas fa-shopping-cart"></i> 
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
      {/* <footer> 
        <p>&copy; Meijer 2024</p>
      </footer>*/}
    </div>
  );
}

export default DefaultLayout;
