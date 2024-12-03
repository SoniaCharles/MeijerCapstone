import './Home.css';
import { Link } from 'react-router-dom';
import purplecow from "./assets/purplecow.png";
import fresh from "./assets/fresh.png";
import truegoodness from "./assets/truegoodness.png";
import frederiks from "./assets/frederiks.png";
import meijer from "./assets/meijer.png";
import mgraphic from "./assets/m-graphic.png"
import ProductList from './components/ProductList';
import SimplyGive from './assets/simplygivelogo.png'
import store from './app/store';
import { Provider } from 'react-redux';

import React from 'react';

function Home() {
  return (
    <div>
        {/* Simply Give promotion */}
        <div className="brand-promo">
          <div className="simply-give-graphic">
            <img src={SimplyGive} alt="simply give imgage" />
          </div>
          <Link to="/SimplyGive" className="simply-give-link">
            <h3 className="brand-promo-title">Support Simply Give</h3>
            <p className="brand-promo-about">Shop our brands and we’ll match part of your purchase as a donation to a nonprofit that we support through our Simply Give donation program.</p>
            <p className="sg-learn-more">Learn more</p>
          </Link>
        </div>
        {/* Shop Meijer brands */}
      <p className="home-shop">Our Brands</p>
      <div className="brand-all-categories">
        {/*Purple Cow */}
        <div className="brand-category">
          <Link to="/PurpleCow" className="brand-link"> 
            <img src={purplecow} alt="purple cow icon" className="brand-icon" />
            <p>Purple Cow</p>
          </Link>
        </div>
        {/* Fresh */}
        <div className="brand-category">
          <Link to="/Fresh" className="brand-link">
            <img src={fresh} alt="fresh icon" className="brand-icon" />
            <p>Fresh</p> 
          </Link>
        </div>
        {/* True Goodness */}
        <div className="brand-category">
          <Link to="/TrueGoodness" className="brand-link">
            <img src={truegoodness} alt="true goodness icon" className="brand-icon" />
            <p>True Goodness</p>
          </Link>
        </div>
        {/* Frederik's */}
        <div className="brand-category">
          <Link to="/Frederiks" className="brand-link">
            <img src={frederiks} alt="frederiks icon" className="brand-icon" />
            <p>Frederik's</p>
          </Link>
        </div>
        {/* Meijer Brand */}
        <div className="brand-category">
          <Link to="/MeijerBrand" className="brand-link">
            <img src={meijer} alt="meijer brand icon" className="brand-icon" />
            <p>Meijer Brand</p>
          </Link>
        </div>
      </div>
      {/* Rewards promotion */}
      <div className="rewards-promo">
        <div className="rewards-graphic">
          <img src={mgraphic} alt="meijer image" />
        </div>
        <Link to="/SignIn" className="rewards-link">
        <div className="rewards-about">
          <h3 className="rewards-promo-title">Join Our New Rewards Program!</h3>
          <p className="rewards-promo-about">Donate to a good cause and save money through exclusive rewards!</p>
          <p className="learn-more">Learn more</p>
        </div>
        </Link>
      </div>

      <script>
        document.addEventListener("DOMContentLoaded", function() {
          <ProductList className='hidden' brand= "Meijer" category= "Bakery"  />
         

        });
      </script>
    </div>
  );
}

export default Home;