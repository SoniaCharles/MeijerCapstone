import './Meijer-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function MeijerBeverage() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/MeijerBrand" class="page-nav-link">
                    <p>Meijer Brand</p>
                </Link>
                <p> | </p>
                <p>Beverage</p>
            </div>
            <h1>Shop Meijer Beverage Products</h1>
            <ResultsPage brand="Meijer" category="Beverage"  />
        </div>
    );
}
  
export default MeijerBeverage;