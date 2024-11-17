import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './DefaultLayout.css';
import meijer_logo from './assets/meijer_logo.png';
import Quantity from './components/Quantity';
import Swal from 'sweetalert2';
import '@fortawesome/fontawesome-free/css/all.min.css';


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

  // Add this state and function in DefaultLayout.js

const [searchQuery, setSearchQuery] = useState(''); // State for search input

const handleSearch = async (e) => {
  e.preventDefault(); // Prevent page refresh on form submit

  // Ensure the search query is not empty before proceeding
  if (!searchQuery.trim()) {
    Swal.fire({
      title: 'Search Term Required',
      text: 'Please enter a search term before proceeding.',
      icon: 'warning',
      confirmButtonText: 'OK',
    }); 
      return;
  }
  navigate('/searchResults', { state: { searchQuery } });

  // Construct the URL with the search term
  // const url = `http://localhost:5293/Products/search?searchTerm=${(searchQuery)}`;

  // try {
  //     const response = await fetch(url, {
  //         method: 'GET',
  //         headers: {
  //             'Accept': '*/*', // Set accept header to indicate the expected response format
  //         },
  //     });

  //     if (response.ok) {
  //         const data = await response.json();
  //         console.log("searchResults", data);
  //         // Navigate to the search results page with the results
  //         navigate('/searchResults', { state: { data, searchQuery } });
  //     } else {
  //         console.error('Failed to fetch search results');
  //         // Optional: You can also display an error message to the user
  //     }
  // } catch (error) {
  //     console.error('Error:', error);
  //     // Optional: Display an error message if there's a network issue
  // }
};


const handleLogout = () => {
  localStorage.removeItem('userName');
  setUserName(null);
  localStorage.removeItem('store_StreetName');
  localStorage.removeItem('store_City');
  localStorage.removeItem('store_State');
  localStorage.removeItem('store_ZipCode');
  localStorage.removeItem('customerID');
  localStorage.removeItem("couponId");
  localStorage.removeItem("discount");
  localStorage.removeItem("mPerksCoupon");
  localStorage.removeItem("FirstCouponCheck");
  navigate('/');
};

const handlemperks = () => {
  navigate('/mPerks');
};

const handleOrderHistory = () => {
  navigate('/OrderHistory');
};

  return (
    <div>
      <header className="App-header">
        <Link to="/">
          <img src={meijer_logo} style={{ width: '100px', height: 'auto' }} className="App-logo" alt="meijer_logo" />
        </Link>
        <div className="search-bar">
          <form onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} // Update search query state
            />
            <button type="submit" className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </form>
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
                  <button onClick={handlemperks}>My mPerks Dashboard</button>
                  <button onClick={handleOrderHistory}>My Order History</button>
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
                All Brands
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
