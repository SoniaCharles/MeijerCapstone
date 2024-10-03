import './Fresh-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function FreshMeat() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/Fresh" class="page-nav-link">
                    <p>Fresh</p>
                </Link>
                <p> | </p>
                <p>Meat</p>
            </div>
            <h1>Shop Fresh Meat Products</h1>
            <ResultsPage brand="Fresh From Meijer" category="Meat" />
        </div>
    );
}
  
export default FreshMeat;