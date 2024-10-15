import './Frederiks-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function FrederiksCandy() {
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
                <p>Candy</p>
            </div>
            <h1>Shop Frederik's Candy Products</h1>
            <ResultsPage brand="Frederiks By Meijer" category="Candy"  />
        </div>
    );
}
  
export default FrederiksCandy;