import './Frederiks-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function FrederiksDairy() {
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
                <p>Dairy</p>
            </div>
            <h1>Shop Frederik's Dairy Products</h1>
            <ResultsPage brand="Frederiks By Meijer" category="Dairy"  />
        </div>
    );
}
  
export default FrederiksDairy;