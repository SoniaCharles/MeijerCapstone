import './Frederiks-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function FrederiksBeverage() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/Frederiks" class="page-nav-link">
                    <p>Frederiks</p>
                </Link>
                <p> | </p>
                <p>Beverages</p>
            </div>
            <h1>Shop Frederik's Beverage Products</h1>
            <ResultsPage brand="Frederiks By Meijer" category="Beverage"  />
        </div>
    );
}
  
export default FrederiksBeverage;