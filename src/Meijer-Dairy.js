import './Meijer-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function MeijerDairy() {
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
                <p>Dairy</p>
            </div>
            <h1>Shop Meijer Dairy Products</h1>
            <ResultsPage brand="Meijer" category="Dairy"  />
        </div>
    );
}
  
export default MeijerDairy;